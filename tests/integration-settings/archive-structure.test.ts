import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

test("the retired archive dashboard has no pages left", () => {
  assert.equal(existsSync("app/(dashboard)/dashboard/archive"), false);
  for (const page of [
    "app/(dashboard)/dashboard/archive/page.tsx",
    "app/(dashboard)/dashboard/archive/layout.tsx",
    "app/(dashboard)/dashboard/archive/collections/page.tsx",
    "app/(dashboard)/dashboard/archive/assets/page.tsx",
  ]) assert.equal(existsSync(page), false, page + " should not remain a dashboard destination");
});

test("archive APIs remain protected and the retired dashboard UI is removed", () => {
  const api = readFileSync("app/api/admin/archive/uploaded-files/route.ts", "utf8");
  assert.match(api, /requireArchiveUploadedFileListAccess/);
  assert.match(api, /requireArchiveActionAccess\("archiveUpload"\)/);
  const retiredComponents = "app/(dashboard)/dashboard/archive/_components";
  // Git omits empty directories, so a clean checkout has no directory here.
  assert.deepEqual(existsSync(retiredComponents) ? readdirSync(retiredComponents) : [], []);
});
