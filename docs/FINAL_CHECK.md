# Final check: build, tests, pages, flows

Checked on 2026-12-04 on branch `full-app`, on the Windows development machine, with a safe environment: no real database, payment keys or messaging keys. The local `.env` belongs to the old Minber project and was never used.

**Short answer:**
- **Build and type checks:** clean.
- **Tests:** all fixable failures are fixed; the rest need a Linux or VPS environment.
- **Pages:** 12 of the design's 21 pages are ported. **9 are not.**
- **Not done:** the visual comparison and the live payment flow could not be run on this machine. This document says why and what is needed.

## 1. Build and tests

`npm run build` runs these steps in order. Each was run separately so one failure doesn't hide the others.

| Step | Result |
|---|---|
| `reject-staging-production-build`, `prisma generate` (both schemas) | Pass |
| `preflight:release-metadata` | Pass |
| `typecheck:content-editor-service`, `typecheck:communication-runtime`, `typecheck:integration-release` | Pass |
| `typecheck:baseline` | Pass: 0 errors |
| `lint:ci` | Pass: no new findings (144, below the baseline) |
| `next build` | Pass: every route compiles |
| `ensure-content-editor-indexes --production` | Needs the production database (`DATABASE_URL`); it is the deploy-time step |
| Playwright `--list` | Pass: 62 tests in 11 files compile. They need a seeded database to run (section 4) |
| Content-editor tests (`tests/content-editor`) | All pass except 5 (see below) |
| Integration tests (`tests/integration-settings`) | All pass except 5 (see below) |

**Fixed in this check:**
- **Line endings:** added `.gitattributes`, which checks text files out with LF on every platform. Six tests read source files with `\n` patterns and failed on Windows checkouts (`core.autocrlf=true` gave CRLF). They now pass: `retired-template-cleanup`, `chart-no-unused-relations`, `inbox-alerts-quick-replies`, `ramadan-hardening`, `searchable-phone-codes`, `waqf-gift`.
- **`public-locale-payload`:** it still tested the ja/zh/hi font files removed with those locales. It now checks that no supported locale needs its own font and that the identity faces are self-hosted.
- **`e2e/recurring.spec.ts`:** now opens `/monthly`, not `/recurring-donation`.

**Still failing here: environment only, not code.** These need Linux, bash and the VPS tools:

| Test | Cause |
|---|---|
| `deploy-reviewed-dashboard`, `release-provider-recovery`, `release-source-ref`, `deploy-vps-node-runtime`, `vps-cron-loopback` | Need `bash` and `flock` (VPS release scripts) |
| `release-metadata-runtime`, `settings-command-atomic`, `cron-env-regression` | Create symlinks; Windows refuses without Developer Mode (`EPERM`) |
| `inbox-media` | Needs `ffmpeg` |
| `campaign-recovery-audit` | Its command-line check has a 20-second limit; on this machine startup alone takes about 45 seconds. The output is correct (`READ_FAILED`) |
| `scripts/release-job.test` | Hangs on Windows; skipped |

**To do:** run the full `npm run build` and both test suites in Linux CI. The deploy target is Vercel (BASE_PLAN decision 21), and the VPS scripts and their tests (the first row above) are planned for removal in the cleanup step.

## 2. Pages: design versus app

`../Burak-design/app/[lang]` has **21** `page.tsx` files.

| Design page | App route | Status |
|---|---|---|
| `/projects`, `/projects/[slug]` | same | Done |
| `/zakat`, `/monthly` | same | Done |
| `/lamps`, `/teachers-day` | same | Done |
| `/quds`, `/quds/[id]` | same | Done |
| `/about`, `/volunteer`, `/reports`, `/documents` | same | Done |
| `/` (home) | `/` | **Not ported:** still the Minber home layout (PORT_PLAN row 1) |
| `/news` | `/news` | **Not ported:** Minber layout (row 11) |
| `/news/[slug]` | none; articles are at `/blog/[postId]` | **Missing route** (row 12) |
| `/media` | none; `/video-programmes` is the nearest | **Missing route** (row 13) |
| `/contact` | none; the old page is `/contact-us` | **Missing route** (row 17) |
| `/cart` | `/cart` | **Not ported:** Minber layout (row 18) |
| `/checkout` | `/checkout` | **Not ported:** Minber layout (row 19) |
| `/thank-you` | none; gateways return to `/success/[id]` | **Missing route** (row 20) |
| `/account` | `/account` (+ `/profile`) | **Not ported:** Minber layout (row 21) |

Header, footer, mobile bar, fonts, colours, emails, receipts and certificates already use the Burak identity on every page, including the unported ones. The unported pages work; they just keep the inherited layout. The header hides its media link until `/media` exists.

**Remaining port work, in order:**
- `/contact`, `/news` and `/news/[slug]`, `/media`: these replace `/contact-us`, `/blog/*` and `/video-programmes`, with redirects.
- `/cart`, `/checkout`, `/thank-you/[id]`: gateway returns move from `/success/[id]` to `/thank-you/[id]`, keeping `/success` as a redirect.
- `/account`.
- The home page (about 10 brand sections).

## 3. Visual comparison (desktop + mobile × 8 languages): not run

Three things are missing on this machine:
- **A seeded database:** pages render from real data, but the local in-memory MongoDB managed only one query every ~8 s, so a seeded copy could not be served.
- **A runnable design:** the design must not be run in place, because `next dev` writes `.next` into the read-only `../Burak-design`.
- **A browser:** none is installed, and drive C: is full (under 1 GB free).

**Ready to run:** `scripts/qa-design-parity.mjs` shoots every design route against the app route, in all 8 languages, at 1440 px and 390 px. It writes a side-by-side `index.html`, which needs a human review. Usage is in the file header:
1. Run a copy of the design on port 3100.
2. Run the app against a seeded database (README → Database) on port 3000.
3. `npx playwright install chromium`.
4. `node scripts/qa-design-parity.mjs`.

The design has no es/pt, so those are paired with its English pages.

## 4. Donation flow (cart → checkout → gateway → receipt → certificate): not run live

**Missing:** sandbox credentials for each gateway, plus a seeded database. The only keys on this machine are Minber's live ones, which must never be used (CLAUDE.md, BASE_PLAN).
- **Stripe:** a test-mode account (`sk_test_…`, `pk_test_…`, webhook secret).
- **Albaraka:** EPOS 2D/3D test merchant credentials.
- **PayFor:** Ziraat Katılım 3D Pay test credentials.

**Covered by the automated tests (passing):**
- **Albaraka:** `albaraka-2d`, `albaraka-checkout-flow`, `albaraka-mac-contract`, `albaraka-p2034-retry`, `albaraka-recurring`.
- **PayFor:** `payfor-contract`, `payfor-main-gateway`, `payfor-public-redirect`.
- **Stripe:** `stripe-polling-race`.
- **All gateways:**
  - routing and authenticity: `payment-routing-server`, `payment-routing-trial`, `payment-callback-authenticity`, `donor-gateway-override`;
  - failures and cards: `failed-payment-flow`, `payment-failure-text`, `payment-card-management`;
  - receipts: `payment-receipt-dispatch`, `receipt-currency-and-upgrade`, `receipt-turkish-wording`;
  - certificates: `gift-transport-and-certificate`, `manual-certificate-contract`;
  - checkout: `checkout-validation`.
- **Browser specs** (need a seeded database and test keys): `e2e/donation-checkout`, `e2e/certificate`, `e2e/bank-transfer`, `e2e/recurring`, `e2e/quick-donate`.

**Manual test plan, once sandbox keys and a seeded database exist.** Run it in ar and in one LTR language, on desktop and on a phone.
1. **Add to the basket** from a project card, the project page, `/zakat` (with the calculator's amount), `/monthly` (charge day), `/lamps` (5 lamps, with a dedication name) and `/teachers-day`. Each row shows the right amount, currency, frequency and dedication in `/cart`.
2. **Checkout with each gateway.** For each one, confirm the redirect back, that the donation is marked paid in the dashboard, and that the receipt email arrives:
   - **Stripe:** test card `4242 4242 4242 4242`.
   - **Albaraka:** its test card, 3D.
   - **PayFor:** its test card, 3D.
3. **Repeat with a declined card** for each gateway: you land on the failure page and nothing is marked paid.
4. **Monthly:** the first charge is taken and the plan appears in `/account` with the chosen day.
5. **Documents:** open `/documents?donation=<id>&t=<token>` from the email. The receipt tab and the thank-you certificate tab render, print and download as PDF.
   - Lamps and teachers-day gifts issue the certificate in the dedication name.
   - A wrong token returns 404.
6. **Bank transfer:** choose bank transfer, upload a receipt on `/bank-transfer`, approve it in the dashboard, and the receipt follows.

## 5. Other open items

**Data and content (owner):**
- Run `npm run db:setup` once against a real (replica-set) database. Locally it was verified up to the posts; the FAQs, bank accounts, videos and the second (re-run) pass were not reached because the machine was too slow.
- Replace the sample campaigns, news and texts with real ones, and review the agent-made es/pt (and partly fr/id/de) translations of the seed data and the page copy.
- Burak's licence/registry and tax numbers for receipts (hidden while empty).
- The about page quotes "600+ projects / over one million beneficiaries": confirm these figures.

**Keys and services (owner):** every integration needs Burak's own keys (`.env.example`):
- payments: Stripe, Albaraka, PayFor;
- messaging: Elastic Email, Brevo, WhatsApp/Meta templates;
- analytics and AI: GA4, Meta Pixel, OpenAI.

**Code follow-ups** (also listed in `docs/PORT_PLAN.md` → Port log):
- Point emails, WhatsApp document buttons, the success page and the account page at `/documents`, and redirect `/receipt/*` and `/certificates/*` there.
- A beneficiaries / items-delivered field in the reports CMS, for the reports and about figures.
- `/quds/<id>` in the sitemap.
- The dashboard's public-page preview still renders the old Minber components for the ported pages.
- The cleanup step: remove the VPS/PM2 scripts and tests, the unused Minber dashboard sections (BASE_PLAN decision 19) and the `.vl-*` CSS. Rename the internal `minbar` folders and keys (decision 20) after the port is finished.

**Machine:**
- Drive C: has under 1 GB free, which breaks temporary files, browser installs and tooling.
- `tmp/mongo-test/` (git-ignored, about 1 GB: the downloaded MongoDB and test data) can be deleted.
