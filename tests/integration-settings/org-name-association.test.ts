import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { SUPPORTED_LOCALES } from "../../lib/locales";
import { siteName } from "../../lib/site-config";
const read = (l: string) => fs.readFileSync(`i18n/messages/${l}.json`, "utf8");
// Burak's legal entity is an association (Dernek), but its approved public brand is "Burak Foundation" / "مؤسسة البراق":
// the public name must be siteName(locale) in every language, and the legal name stays visible in the footer.
test("the organization's public name is siteName(locale) in every supported language, with the registered legal name in the footer", () => {
  for (const lang of SUPPORTED_LOCALES) {
    const m = JSON.parse(read(lang));
    const name = siteName(lang);
    assert.equal(m.QuickDonate.associationName, name, lang); assert.equal(m.AboutUs.associationName, name, lang);
    assert.ok(m.Footer.copyright.includes(name), lang); assert.ok(m.Footer.description.includes(name), lang);
    assert.match(m.Footer.description, /Burak Mukaddes Mekanları Tanıtma ve Kültür Derneği/, lang);
    assert.doesNotMatch(read(lang), /Minber-i Aks|Minberi ?Aksa|Minbar al-Aqsa|مؤسسة منبر|جمعية منبر/, lang);
  }
  assert.match(read("tr"), /dernekle iletişime geçin/);
  assert.match(read("tr"), /Vakıf Sertifikası/, "the waqf product keeps its name");
});
