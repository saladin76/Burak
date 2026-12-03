import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (p: string) => fs.readFileSync(p, "utf8");
test("design phone layout: WhatsApp and the assistant live in the bottom bar, which slides in after scrolling", () => {
  const bar = read("components/minbar/shell/MobileBottomNav.tsx");
  assert.match(bar, /href=\{WHATSAPP_URL\}/);
  assert.match(bar, /onClick=\{\(\) => openConcierge\(\)\}/);
  assert.match(bar, /setShow\(window\.scrollY > 400\)/);
  assert.match(bar, /show \? "translate-y-0" : "translate-y-full"/);
  // The desktop WhatsApp button (design layout) is large-screen only.
  assert.match(read("components/minbar/shell/Footer.tsx"), /className="bk-wa-fab no-print fixed bottom-5 start-5 z-30 hidden [^"]*lg:grid"/);
  const css = read("styles/minbar/minbar.css");
  assert.match(css, /\.cg-launch-wrap \.cg-launcher-label \{ display: inline !important; \}/);
});
