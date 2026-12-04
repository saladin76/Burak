#!/usr/bin/env node
/**
 * Side-by-side screenshots of the approved design and this app, for visual QA
 * (docs/FINAL_CHECK.md). Every design route × 8 locales × desktop and mobile.
 *
 *   # 1. Run the design from a COPY (never inside ../Burak-design: it is read-only
 *   #    and `next dev` writes .next there):
 *   cp -r ../Burak-design /tmp/burak-design && cd /tmp/burak-design && npm ci && npx next dev -p 3100
 *   # 2. Run this app against a seeded database (README → Database): npm run dev
 *   # 3. Shoot:
 *   npx playwright install chromium
 *   node scripts/qa-design-parity.mjs --design http://localhost:3100 --app http://localhost:3000 --out tmp/parity
 *   # 4. Open tmp/parity/index.html
 *
 * The design has no es/pt; those app locales are paired with the design's `en`.
 * Detail routes use a seeded sample (projects/qanadeel-al-aqsa, quds/dome-of-the-rock,
 * the first news post). Pass --only=/zakat,/lamps to shoot a subset.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`)) ?? (process.argv.includes(`--${name}`) ? process.argv[process.argv.indexOf(`--${name}`) + 1] : null);
  return hit ? hit.replace(`--${name}=`, "") : fallback;
};
const DESIGN = arg("design", "http://localhost:3100");
const APP = arg("app", "http://localhost:3000");
const OUT = arg("out", "tmp/parity");
const ONLY = (arg("only", "") || "").split(",").filter(Boolean);

const LOCALES = ["ar", "en", "fr", "tr", "id", "pt", "es", "de"];
const DESIGN_LOCALE = (l) => (l === "pt" || l === "es" ? "en" : l);
/** Design route → app route (same unless a page lives under another slug). */
const ROUTES = [
  ["/", "/"],
  ["/projects", "/projects"],
  ["/projects/qanadeel-al-aqsa", "/projects/qanadeel-al-aqsa"],
  ["/zakat", "/zakat"],
  ["/monthly", "/monthly"],
  ["/lamps", "/lamps"],
  ["/quds", "/quds"],
  ["/quds/dome-of-the-rock", "/quds/dome-of-the-rock"],
  ["/teachers-day", "/teachers-day"],
  ["/volunteer", "/volunteer"],
  ["/news", "/news"],
  ["/media", "/media"],
  ["/reports", "/reports"],
  ["/documents", "/documents"],
  ["/about", "/about"],
  ["/contact", "/contact"],
  ["/cart", "/cart"],
  ["/checkout", "/checkout"],
  ["/account", "/account"],
].filter(([d]) => !ONLY.length || ONLY.includes(d));
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844, isMobile: true, hasTouch: true } };

const slug = (s) => s.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const rows = [];
for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch });
  const page = await context.newPage();
  for (const locale of LOCALES) {
    for (const [designPath, appPath] of ROUTES) {
      const base = `${vpName}-${locale}-${slug(designPath)}`;
      const shots = {};
      for (const [side, url] of [["design", `${DESIGN}/${DESIGN_LOCALE(locale)}${designPath === "/" ? "" : designPath}`], ["app", `${APP}/${locale}${appPath === "/" ? "" : appPath}`]]) {
        const file = `${base}-${side}.png`;
        try {
          const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
          await page.screenshot({ path: join(OUT, file), fullPage: true });
          shots[side] = { file, status: res?.status() ?? 0, url };
        } catch (error) {
          shots[side] = { file: null, status: 0, url, error: String(error).slice(0, 200) };
        }
      }
      rows.push({ vpName, locale, designPath, ...shots });
      console.log(`${vpName} ${locale} ${designPath}: design ${shots.design.status} · app ${shots.app.status}`);
    }
  }
  await context.close();
}
await browser.close();

const cell = (s) => (s.file ? `<a href="${s.file}"><img src="${s.file}" loading="lazy"></a>` : `<p class="err">${s.error ?? "no screenshot"}</p>`) + `<small>${s.status} · ${s.url}</small>`;
writeFileSync(
  join(OUT, "index.html"),
  `<!doctype html><meta charset="utf-8"><title>Design parity</title><style>body{font:14px system-ui;margin:16px}table{border-collapse:collapse;width:100%}td{vertical-align:top;border:1px solid #ccc;padding:6px;width:50%}img{width:100%}small{display:block;color:#555;word-break:break-all}.err{color:#b42318}h2{position:sticky;top:0;background:#fff}</style>
<h1>Design parity: ${rows.length} pairs</h1>${rows.map((r) => `<h2>${r.vpName} · ${r.locale} · ${r.designPath}</h2><table><tr><td>${cell(r.design)}</td><td>${cell(r.app)}</td></tr></table>`).join("")}`,
);
console.log(`\n${rows.length} pairs → ${join(OUT, "index.html")}`);
