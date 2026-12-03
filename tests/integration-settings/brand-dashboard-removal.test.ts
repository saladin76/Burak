import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  DASHBOARD_NAV_GROUPS,
  DASHBOARD_NAV_HREFS_ORDERED,
  resolveActiveDashboardHref,
} from "../../lib/dashboard/nav-config";
import { DASHBOARD_PERMISSION_KEYS } from "../../lib/dashboard/permissions";

test("brand is absent from dashboard navigation and visible permissions", () => {
  assert.equal(DASHBOARD_NAV_GROUPS.some((group) => group.group === "الهوية"), false);
  assert.equal(DASHBOARD_NAV_HREFS_ORDERED.some((href) => href.startsWith("/dashboard/brand")), false);
  assert.equal((DASHBOARD_PERMISSION_KEYS as readonly string[]).includes("brand"), false);
});

test("active navigation resolves one longest matching route", () => {
  // Sample routes only  this exercises the longest-prefix logic, not the routes themselves.
  // Switched off /dashboard/operations now that it is gone, so the fixture cannot be mistaken
  // for a claim that those pages still exist.
  const hrefs = [
    "/dashboard",
    "/dashboard/platform-connections",
    "/dashboard/platform-connections/communication",
  ];
  assert.equal(
    resolveActiveDashboardHref("/dashboard/platform-connections/communication/senders", hrefs),
    "/dashboard/platform-connections/communication",
  );
  assert.equal(resolveActiveDashboardHref("/dashboard", hrefs), "/dashboard");
  assert.equal(resolveActiveDashboardHref("/dashboard-other", hrefs), null);
});

test("retired brand, archive, ads and executive dashboard routes and their exclusive APIs are removed", () => {
  for (const path of [
    "app/(dashboard)/dashboard/brand",
    "app/(dashboard)/dashboard/archive",
    "app/(dashboard)/dashboard/ads",
    "app/(dashboard)/dashboard/executive",
    "lib/brand",
    "app/(dashboard)/dashboard/brand/_components/BrandCenterView.tsx",
    "app/(dashboard)/dashboard/brand/_components/BrandAssetCreatePanel.tsx",
    "app/(dashboard)/dashboard/brand/_components/BrandColorCreatePanel.tsx",
    "app/(dashboard)/dashboard/brand/_components/BrandFontCreatePanel.tsx",
    "app/(dashboard)/dashboard/brand/_components/BrandGuidelineCreatePanel.tsx",
    "app/(dashboard)/dashboard/brand/_components/BrandMessageFrameworkCreatePanel.tsx",
    "app/api/admin/brand/assets/route.ts",
    "app/api/admin/brand/colors/route.ts",
    "app/api/admin/brand/fonts/route.ts",
    "app/api/admin/brand/guidelines/route.ts",
    "app/api/admin/brand/frameworks/route.ts",
    "app/api/admin/brand/overview/route.ts",
    "app/api/admin/brand/ai/route.ts",
    "app/api/admin/archive/assets/[id]/add-to-brand-assets/route.ts",
  ]) {
    assert.equal(existsSync(path), false, `${path} must be removed`);
  }
});

