import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (p: string) => fs.readFileSync(p, "utf8");
test("Clarity 22 Nov: every heavily tapped dead element now responds", () => {
  const pd = read("components/minbar/projects/ProjectDetail.tsx");
  assert.match(pd, /onClick=\{\(\) => setShowFullSummary\(true\)\}/); assert.match(pd, /\{tCommon\("readMore"\)\}/);
  assert.match(read("components/minbar/projects/ProjectHeroMedia.tsx"), /className="pd-hero-track" onClick=\{\(\) => goTo\(\(active \+ 1\) % images\.length\)\}/);
  assert.match(read("components/minbar/waqf/WaqfPage.tsx"), /<a key=\{aid\.key\} href="#meter-picker" className="wq-aid-card"/);
  const g = read("components/minbar/shell/FieldGallery.tsx"); assert.match(g, /onTouchEnd=/); assert.match(g, /onClick=\{\(\) => \{ if \(images\.length > 1\) step\(1\); \}\}/);
  // The design's phone bar replaces the bottom navigation: its assistant button opens the concierge.
  assert.match(read("components/minbar/shell/MobileBottomNav.tsx"), /onClick=\{\(\) => openConcierge\(\)\}/);
});
