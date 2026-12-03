import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SITE_CONTACT, WHATSAPP_URL, telHref } from "../../lib/site-config";

test("WhatsApp and phone links come from the site config", () => {
  assert.equal(SITE_CONTACT.whatsapp, "905312800217");
  assert.equal(WHATSAPP_URL, "https://wa.me/905312800217");
  assert.equal(SITE_CONTACT.whatsappDisplay, "+90 531 280 02 17");
  assert.equal(telHref(SITE_CONTACT.phone), "tel:+905312800217");
});

test("no other WhatsApp number is written anywhere in the public site's code", () => {
  const files: string[] = [];
  const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!/node_modules|\(dashboard\)|[\\/]api$|tests?$/.test(p)) walk(p); } else if (/\.(tsx?|json)$/.test(e.name)) files.push(p); } };
  for (const d of ["app", "components", "lib/minbar"]) if (fs.existsSync(d)) walk(d);
  const bad = files.flatMap((f) => [...fs.readFileSync(f, "utf8").matchAll(/wa\.me\/(\d+)|whatsapp(?:Number)?\s*[:=]\s*"(\d{10,15})"/gi)]
    .map((m) => m[1] ?? m[2]).filter((n) => n && n !== SITE_CONTACT.whatsapp).map((n) => `${f}: ${n}`));
  assert.deepEqual(bad, []);
});
