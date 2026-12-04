import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { SUPPORTED_LOCALES } from "../../lib/locales";
import { LOCALE_FONT_STYLESHEETS } from "../../lib/locale-fonts";
import { pickNamespaces, SHELL_NAMESPACES, LEGACY_NAMESPACES } from "../../i18n/locale-messages";

for(const locale of SUPPORTED_LOCALES)test(`${locale}: public shell meets the translation payload budget while legacy copy remains available`,()=>{
 const shell=pickNamespaces(locale,SHELL_NAMESPACES),legacy=pickNamespaces(locale,[...SHELL_NAMESPACES,...LEGACY_NAMESPACES]);
 assert.ok(shell.Navbar&&shell.navigation&&shell.Concierge&&shell.CategoryNav);
 assert.equal(shell.Profile,undefined);assert.equal(shell.DonationSuccess,undefined);assert.ok(legacy.Profile&&legacy.DonationSuccess);
 const small=Buffer.from(JSON.stringify(shell)),large=Buffer.from(JSON.stringify(legacy));assert.ok(small.length<large.length*.6);assert.ok(gzipSync(small).length<16000,`${locale}: compressed shell exceeds 16 KB`);
});
/* Every supported locale is Arabic or Latin script, which the self-hosted identity faces
   cover, so no locale loads its own font stylesheet (the ja/zh/hi faces left with those locales). */
test("no supported locale needs its own font stylesheet", () => {
 for (const locale of SUPPORTED_LOCALES) assert.equal(LOCALE_FONT_STYLESHEETS[locale], undefined, `${locale} should use the identity faces`);
});
test("the identity faces are self-hosted woff2 with modern Unicode subsets", () => {
 const css = readFileSync("styles/self-hosted-fonts.css", "utf8");
 assert.ok(css.includes("unicode-range:") && css.includes("font-display: swap"));
 for (const family of ["IBM Plex Sans Arabic", "Reem Kufi", "Amiri"]) assert.ok(css.includes(`font-family: '${family}'`), family);
 for (const match of css.matchAll(/url\(([^)]+)\)/g)) { assert.ok(match[1].startsWith("/fonts/"), match[1]); assert.ok(match[1].endsWith(".woff2"), match[1]); }
});
