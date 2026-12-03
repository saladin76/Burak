import test from "node:test";
import assert from "node:assert/strict";
import { LEGACY_REDIRECTS } from "../../lib/seo/legacy-redirects";
test("old links redirect permanently to local paths, catch-alls last, and no live page is redirected", () => {
  assert.ok(LEGACY_REDIRECTS.every((r) => r.permanent === true));
  assert.ok(LEGACY_REDIRECTS.every((r) => r.destination.startsWith("/") && !r.destination.startsWith("//")), "redirects stay on this site");
  const firstCatchAll = LEGACY_REDIRECTS.findIndex((r) => r.source.endsWith(":path*"));
  if (firstCatchAll >= 0) assert.ok(LEGACY_REDIRECTS.slice(firstCatchAll).every((r) => r.source.endsWith(":path*")), "catch-alls last");
  assert.ok(LEGACY_REDIRECTS.every((r) => !/\/(bagislar|recurring-donation|msharya-alqds-alwqfy)$/.test(r.source)), "no live page is redirected");
  assert.ok(LEGACY_REDIRECTS.every((r) => !/minber|minbar/i.test(r.source + r.destination)), "no Minber-era redirects remain");
});
