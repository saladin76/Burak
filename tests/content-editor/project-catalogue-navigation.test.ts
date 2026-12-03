import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import React from "react";
import * as jsx from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { messagesFor } from "../../i18n/locale-messages";
import type { MessageObject } from "../../i18n/message-quality";
import { SUPPORTED_LOCALES } from "../../lib/locales";
import { buildCatalogueNavigation, type CatalogueNavigationLabels } from "../../lib/minbar/project-catalogue-navigation";
import * as projectOrder from "../../lib/content-editor/project-order";
import { publicProjectFilters, type ProjectFilterOption } from "../../lib/minbar/project-filter-options";
import { miaPath } from "../../lib/minbar/routes";

const ROLES = ["gaza", "aqsa", "jerusalem", "waqf", "zakat", "recurring"] as const;

function labels(locale: string) { return (messagesFor(locale).projects as MessageObject).catalogueNavigation as CatalogueNavigationLabels; }
function row(baseSlug: string, kind: "category" | "programme" = "category", slug = baseSlug): ProjectFilterOption {
  return { key: `${kind}:${baseSlug}`, id: baseSlug, kind, name: "CMS title", slug, baseSlug, icon: "layout-grid", order: 0, projectIds: ["one"] };
}
function fixture() {
  return [row("region-al-quds"), row("region-al-aqsa"), row("region-gaza"), row("type-zakat"), row("type-recurring")];
}
test("CMS names and saved category/page ordering remain authoritative after page-link binding", () => {
  const rows=fixture();rows[0].name="القدس الجديدة";
  const result=buildCatalogueNavigation("ar",rows,rows.map(row=>row.key),labels("ar"));
  assert.deepEqual(result.map(row=>row.key),[rows[0].key,rows[1].key,rows[2].key,"page:zakat","page:recurring","page:waqf"]);
  assert.equal(result[0].name,"القدس الجديدة");
  assert.equal(result.find(row=>row.key==="page:zakat")?.href,miaPath("zakatCalculator","ar"));
  assert.equal(result.filter(row=>row.key==="page:zakat").length,1);
  assert.equal(rows[0].name,"القدس الجديدة");
});

test("every supported language has its own labels and page links retain that locale", () => {
  for (const locale of SUPPORTED_LOCALES) {
    const result = buildCatalogueNavigation(locale, fixture(), null, labels(locale));
    for (const role of ROLES) assert.ok(labels(locale)[role]?.trim(), `${locale}: ${role}`);
    for (const entry of result) {
      assert.ok(entry.name?.trim(), `${locale}: ${entry.key}`);
      if (entry.href) assert.ok(entry.href.startsWith(`/${locale}/`), `${locale}: ${entry.href}`);
      if (locale !== "ar") assert.doesNotMatch(entry.name, /[\u0600-\u06ff]/);
    }
    assert.equal(result.find(row => row.key === "page:zakat")!.href, miaPath("zakatCalculator", locale));
  }
});
test("new CMS entries append automatically and the next dashboard ordering stays authoritative", () => {
  const original = buildCatalogueNavigation("ar", fixture(), null, labels("ar"));
  const saved = original.map(row => row.key).reverse();
  const extra = row("new-category");
  const result = buildCatalogueNavigation("ar", [...fixture(), extra], saved, labels("ar"));
  assert.deepEqual(result.map(row => row.key), [...saved, extra.key]);
});
test("renamed CMS slugs keep their roles and old hash bookmarks while archived regional filters are absent", () => {
  const renamed = { ...row("new-zakat-url", "category", "zakat-à-jérusalem"), previousSlugs: ["type-zakat"] };
  const result = buildCatalogueNavigation("fr", [renamed], null, labels("fr"));
  assert.equal(result.length, 3);
  const restored = result.find(row => row.key === "page:zakat")!;
  assert.equal(restored.href, miaPath("zakatCalculator", "fr"));
  assert.deepEqual(restored.projectIds, ["one"]);
  assert.ok(restored.hashes?.includes("category:new-zakat-url"));
  assert.ok(restored.hashes?.includes("type-zakat"));
  assert.equal(result.some(row => row.key.startsWith("category:")), false);
});
test("the actual catalogue renders dedicated pages as navigable links, and region filters as buttons with counts", () => {
  const loaded = { exports: {} as { default: React.ComponentType<{ projects: unknown[]; slides: unknown[]; filters: ProjectFilterOption[] }> } };
  const Empty = () => null;
  const dependencies: Record<string, unknown> = {
    react: React, "react/jsx-runtime": jsx, "@/lib/content-editor/project-order": projectOrder,
    "@/lib/minbar/project-filter-options": { publicProjectFilters },
    "next-intl": { useTranslations: (namespace: string) => (key: string) => namespace === "projects.catalogueNavigation" ? labels("ar")[key as keyof CatalogueNavigationLabels] : key },
    "next/link": { default: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => { delete props.prefetch; return React.createElement("a", props, children); } },
    "@/components/minbar/ProjectDonateCard": { default: Empty },
    "@/components/minbar/states/ContentStates": { NoResults: Empty },
    "@/components/minbar/banners/ZakatBanner": { default: Empty },
    "./CategoryIcons": { default: Empty }, "./ProjectsHero": { default: Empty },
  };
  for (const dependency of Object.values(dependencies)) {
    if (dependency && typeof dependency === "object" && "default" in dependency) Object.assign(dependency, { __esModule: true });
  }
  const source = ts.transpileModule(fs.readFileSync("components/minbar/projects/ProjectsPage.tsx", "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  vm.runInNewContext(source, { module: loaded, exports: loaded.exports, require: (name: string) => { assert.ok(name in dependencies, name); return dependencies[name]; } });
  const filters = buildCatalogueNavigation("ar", fixture(), null, labels("ar"));
  const html = renderToStaticMarkup(React.createElement(loaded.exports.default, { projects: [], slides: [], filters }));
  assert.equal((html.match(/<a\b[^>]*data-filter-key=/g) || []).length, 3);
  assert.equal((html.match(/<button\b[^>]*data-filter-key=/g) || []).length, 4);
  assert.equal((html.match(/class="proj-cat-count"/g) || []).length, 4);
  assert.match(html, new RegExp(`<a href="${miaPath("zakatCalculator", "ar").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*data-filter-key="page:zakat"`));
  assert.doesNotMatch(html, /<a\b[^>]*aria-(?:pressed|controls)=/);
  assert.deepEqual([...html.matchAll(/data-filter-key="([^"]+)"/g)].map(match => match[1]), ["all", "category:region-gaza", "category:region-al-aqsa", "category:region-al-quds", "page:zakat", "page:waqf", "page:recurring"]);
});
