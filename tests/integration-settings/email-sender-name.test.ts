import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { siteName } from "../../lib/site-config";
import { SUPPORTED_LOCALES } from "../../lib/locales";

const src = fs.readFileSync("lib/communication/providers/email/client.ts", "utf8");
const start = src.indexOf("export function institutionSenderName"), end = src.indexOf("export type EmailSendResult");
const js = ts.transpileModule(src.slice(start, end).replace("export function", "function") + "\nmodule.exports = { institutionSenderName };", { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod: { exports: { institutionSenderName: (l: string | null | undefined) => string | null } } = { exports: {} as never };
vm.runInNewContext(js, { module: mod, siteName });
const name = mod.exports.institutionSenderName;

test("the sender is the institution's name in the message's language", () => {
  for (const locale of SUPPORTED_LOCALES) assert.equal(name(locale), siteName(locale), locale);
  assert.equal(name("tr-TR"), siteName("tr"));
  assert.equal(name("fr_FR"), siteName("fr"));
  assert.notEqual(name("ar"), name("en"));
});

test("no language keeps the configured sender; an explicit sender name always wins", () => {
  assert.equal(name(null), null);
  assert.equal(name(""), null);
  assert.match(src, /senderName: input\.senderName\?\.trim\(\) \|\| \(input\.purpose === "MARKETING" \? null : institutionSenderName\(input\.locale\)\),/, "marketing keeps the configured sender");
});
