import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const nav = fs.readFileSync("components/minbar/shell/MobileBottomNav.tsx", "utf8");
const css = fs.readFileSync("styles/minbar/minbar.css", "utf8");
const brand = fs.readFileSync("styles/brand.css", "utf8");
const block = css.slice(css.indexOf("Phones: mobile review 2026-11-21"));
const barBlock = brand.slice(brand.indexOf("The phone bar steps aside"));
test("floating buttons step aside while scrolling; the bar carries its own labels", () => {
  assert.match(nav, /root\.dataset\.miaScrolling = "1"/);
  assert.match(nav, /aria-label=\{t\("assistant"\)\}/);
  assert.match(block, /html\[data-mia-scrolling="1"\] \.cg-launch-wrap/);
  assert.match(block, /@media \(max-width: 767px\)/, "phones only");
});
test("only a really open dialog hides the bar (never a closed one kept in the page)", () => {
  assert.match(nav, /className=\{`bk-mobile-bar /);
  assert.doesNotMatch(barBlock, /body:has\(\[role="dialog"\]\)\s/);
  assert.match(barBlock, /\[role="dialog"\]\[data-state="open"\]/);
  assert.match(barBlock, /body\[data-scroll-locked\]/);
  // The assistant sheet stays in the page while closed (aria-hidden, data-open="0"): it must never count as open.
  assert.match(barBlock, /\[aria-modal="true"\]:not\(\[hidden\]\):not\(\[aria-hidden="true"\]\):not\(\[data-open="0"\]\)/);
  assert.equal((block.match(/\{/g) ?? []).length, (block.match(/\}/g) ?? []).length);
  assert.equal((brand.match(/\{/g) ?? []).length, (brand.match(/\}/g) ?? []).length);
});
