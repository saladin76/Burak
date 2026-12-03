import { test } from "node:test";
import assert from "node:assert/strict";
import { clipSeoDescription } from "../../lib/seo-description";

test("published SEO descriptions respect language budgets and keep concise reviewed text intact", () => {
  const concise = "ادعم الأسر في القدس بمشاريع إنسانية موثقة.";
  assert.equal(clipSeoDescription(concise, "ar"), concise);
  for (const locale of ["ar", "en", "tr"]) {
    const text = "<em>Support families in Jerusalem.</em> ".repeat(12), output = clipSeoDescription(text, locale);
    assert.ok(output.length <= 160); assert.ok(!output.includes("<")); assert.ok(output.endsWith("…"));
  }
});
