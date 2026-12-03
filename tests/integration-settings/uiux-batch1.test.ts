import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (p: string) => fs.readFileSync(p, "utf8");
test("UI/UX batch 1: dead taps lead somewhere", () => {
  // The wordmark scrolls to the top when the visitor is already on the home page.
  assert.match(read("components/minbar/shell/Header.tsx"), /if \(current === "home"\) \{\s*e\.preventDefault\(\);\s*window\.scrollTo\(\{ top: 0, behavior: "smooth" \}\);/);
  assert.match(read("components/minbar/home/MediaSections.tsx"), /<a key=\{video\.id\} href=\{viewAllHref\} className="mia-reel"/);
  const css = read("styles/minbar/minbar.css");
  assert.match(css, /div:has\(> \.rc-seg\) \{ flex-wrap: wrap; \}/); assert.match(css, /\.mia-impact-sector > span:has\(> \.mia-impact-sector-value\)/);
});
