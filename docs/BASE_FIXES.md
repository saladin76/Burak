# Base fixes

Bugs fixed in shared (non-design) code inherited from the Minber app. Newest first.

## 2026-12-07: release-metadata test still expected the PayPal step
- **Files:** `tests/content-editor/release-metadata-runtime.test.ts`
- **What changed:** the step indices the test expects now match the 6 steps in `scripts/finalize-reviewed-dashboard.mjs`: all steps `[0..5]`, notification templates (index 1) get `--activate-approved`, the cleanup step (index 3) gets no `--publish`, and selecting gift, notification and greeting runs `[0, 1, 4]`.
- **Why:** removing PayPal also removed the `paypal-webhook` step (formerly index 0) from the script, but the test kept the 7-step indices. Two tests failed, which broke `npm run build:vercel` on Vercel.

## 2026-12-03
- **`lib/**`, `i18n/**` (51 files):** shared modules imported `@/lib/site-config` after the rebrand. The compiled integration-test build (`tsconfig.integration-tests.json`) does not resolve `@/` aliases, so every test that loaded one of them crashed with "Cannot find module". They now import site-config with a relative path, as these modules already did for their other imports.
- **`lib/templates/donation-money.ts`** (`RECURRING_RENEWAL_LABELS`): still carried labels for the 11 removed languages; trimmed to the 8 supported locales, and the dead Norwegian alias was removed.
- **`lib/communication/campaign-public-url.ts`:** the donation-page set listed the removed `zakat` route and the Turkish slug of Minber's deleted pay-zakat page; it now lists `zakatCalculator`.
- **`scripts/prepare-greeting-whatsapp.mjs`:** `mutableLocales` named the removed ja/zh locales; now empty.
- **`lib/utils.ts`** (`getUrl`): the production fallback for OG image links was `https://ub.cafe`, a leftover from an older template. It now falls back to `SITE_CONFIG.url`, so `/api/og` links point at the site when `NEXT_PUBLIC_WEB_URL` is unset.

## 2026-12-03: legacy page slugs still identify their page
- **Files:** `lib/minbar/routes.ts` (`routeForPathname`)
- **What changed:** the route lookup also matches each page's legacy slugs from `LEGACY_SLUGS`.
- **Why:** the design's slugs (`/projects`, `/zakat`, `/monthly`) replaced `/bagislar`, `/zakat-calculator` and `/recurring-donation`. Links already sent in emails and WhatsApp messages carry the old slugs. Campaign link tracking and attribution (`lib/communication/campaign-public-url.ts`) must still recognise them as donation pages. The old URLs themselves 301 to the new ones.
