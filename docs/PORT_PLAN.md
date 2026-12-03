# PORT PLAN: Burak design → Burak app

Source of truth: `../Burak-design` (read-only). Decisions and history: [BASE_PLAN.md](BASE_PLAN.md).

## Rule
- **Every page in the design must exist in this app**, with the design's exact layout, sections, text and images.
- **Minber code supplies only the function and data behind a page:** campaigns, cart, payments, news, receipts, certificates, accounts and so on. Never ship a rebranded Minber page in place of a design page.
- **Brand pages are built only from the design:** home, about, quds, lamps, teachers-day, volunteer, monthly.
- **Conversion rules** (see CLAUDE.md):
  - Tailwind 4 becomes Tailwind 3.
  - The design's `lib/dict` text moves to next-intl messages in all 8 locales.
  - The design's hardcoded `lib/data.ts` content moves to DB, CMS or dashboard data through the existing systems.
  - The design's `localStorage` orders (`lib/orders.ts`) are replaced by real donations.

## Page count check
- `find ../Burak-design/app -name page.tsx` → **21 files**. The table below has **21 rows**, one per file, so all of them are covered.
- Your list also had 21 entries and matches the design exactly. **No design page was missing from it.**
- The design has four more route-level files that are not `page.tsx`. They are listed in the second table:
  - `[lang]/not-found.tsx`
  - `[lang]/layout.tsx` (the site shell)
  - `robots.ts`
  - `sitemap.ts`
- Detail pages in the design are generated from `lib/data.ts`:
  - `projects/[slug]`: 28 projects. Kind `zakat` redirects to `/zakat?region=…`, and `qanadeel-al-aqsa` links to `/lamps`. Some design slugs are broken copies of old URLs (`httpsexamplecomgaza-wells-project`, `httpsburakdernegiorggazze-cadir`, `httpsburakdernegiorgev-onarim`).
  - `news/[slug]`: 4 news items.
  - `quds/[id]`: 8 landmarks (dome-of-the-rock, dome-of-the-chain, qibli-mosque, marwani, bab-al-rahma, buraq-wall, bab-al-asbat, learning-benches).

Status values:
- **DONE**: built from the design on live data.
- **TODO-NEW**: no Minber page or feature; build from the design.
- **TODO-PORT**: build the page from the design and wire it to the listed Minber feature. The existing Minber page is replaced, not restyled.

All routes are under `app/[locale]/`. "Current Minber route" is what exists today and will be replaced or redirected.

## Design pages (21)

| # | Design page | New route in this app | Current Minber route | Minber feature behind it (or NEW) | Status |
|---|---|---|---|---|---|
| 1 | `[lang]/page.tsx` (home) | `/` | `/` (`components/minbar/home/*`) | Campaigns/projects (`ProjectsExplorer`, `ProjectCover`), quick donate + cart (`QuickDonate`), stories (`StoriesBar` ← dashboard `stories`), lamps teaser, impact stats, Jerusalem clock, Know-Quds block, homepage layout settings. Stats/pillars currently hardcoded in the design → QUESTION: dashboard-editable? | TODO-PORT |
| 2 | `[lang]/projects/page.tsx` | `/projects` | `/bagislar` | Campaigns + categories + super-categories (`lib/minbar/projects.ts`, filters by region/kind) | DONE |
| 3 | `[lang]/projects/[slug]/page.tsx` | `/projects/[slug]` | `/bagislar/[slug]` | Campaign detail: progress/goal, quick donate, monthly toggle, gift, bank transfer, related projects. Design redirects `zakat` kind and `qanadeel-al-aqsa` → keep that rule. QUESTION: map design `Region`/`Kind` to Minber categories | DONE |
| 4 | `[lang]/zakat/page.tsx` | `/zakat` (+ `?region=quds\|gaza`) | `/zakat-calculator` | Zakat calculator + zakat campaigns/categories (`pageTemplate: "zakat"`), region giving (`RegionGive`) → cart, FAQ (dashboard `faqs`) | DONE |
| 5 | `[lang]/monthly/page.tsx` | `/monthly` | `/recurring-donation` | Recurring donations (Albaraka scheduler / Stripe), `RegionGive` monthly, FAQ | DONE |
| 6 | `[lang]/lamps/page.tsx` | `/lamps` | — | **NEW** brand campaign page on top of: campaign `qanadeel-al-aqsa` (price $10/lamp, goal 1,000,000 lamps, lamps-lit counter), cart line with a lamp dedication, certificate. QUESTION: dedication storage (gift/certificate system?) and the live "lamps lit" counter source | DONE |
| 7 | `[lang]/quds/page.tsx` | `/quds` | — (Minber `al-aqsa-mosque` / `al-quds-and-the-old-city` were deleted) | **NEW** brand page: interactive Aqsa map, Dome of the Rock, landmarks, Quds library (books/videos/map links), related projects from campaigns. QUESTION: static design content (messages) or CMS? | DONE |
| 8 | `[lang]/quds/[id]/page.tsx` | `/quds/[id]` (8 landmarks) | — | **NEW**: landmark detail + map + related projects. QUESTION: where the 8 landmarks live (messages vs a new CMS model) | DONE |
| 9 | `[lang]/teachers-day/page.tsx` | `/teachers-day` | `/gift` (gift-a-donation) | **NEW** brand page; function from the gift system (gift orders, gift card, gift certificate, recipient email/WhatsApp delivery) with a `teacher` dedication (teacher, subject, student, message). QUESTION: model the dedication in `gift`, or add a field to donation items | DONE |
| 10 | `[lang]/volunteer/page.tsx` | `/volunteer` | `/volunteer` | Messages API (`POST /api/messages`, subject `VOLUNTEERING`) → dashboard inbox. Design form (`VolunteerForm`, 258 lines, multi-step) replaces the Minber form; check its fields fit the message payload | DONE |
| 11 | `[lang]/news/page.tsx` | `/news` | `/news` (+ `/blog`) | Posts/blog CMS (`lib/minbar/posts.ts`, category `news`) | TODO-PORT |
| 12 | `[lang]/news/[slug]/page.tsx` | `/news/[slug]` | `/blog/[postId]` | Post detail + related projects. QUESTION: one `/news/[slug]` for all posts, or keep `/blog` for articles (see unmapped table) | TODO-PORT |
| 13 | `[lang]/media/page.tsx` | `/media` | `/video-programmes` (partial) | Videos (dashboard `videos`, YouTube) + photo slider (site gallery, dashboard `gallery`) + YouTube channel link | TODO-PORT |
| 14 | `[lang]/reports/page.tsx` | `/reports` | — (Minber `achievements-and-reports` was deleted) | Reports CMS (`app/api/reports`, dashboard `reports`) + impact figures by region/kind. QUESTION: figures from donations data or entered in the dashboard | DONE |
| 15 | `[lang]/documents/page.tsx` | `/documents` (`?donation=…&t=…`, noindex) | `/receipt/[donationId]`, `/certificates/thanks/[donationId]`, `/certificates/waqf/[certificateId]` | Receipts + certificates (thanks, gift, lamp, teacher) rendered from a real donation with its access token instead of the design's `localStorage` order. Tabs: receipt / certificate | DONE |
| 16 | `[lang]/about/page.tsx` | `/about` | `/about-us` was deleted | **NEW** brand page from the design (story, vision, goals, intro video). Org text from `SITE_CONFIG` + messages | DONE |
| 17 | `[lang]/contact/page.tsx` | `/contact` | `/contact-us` | Contact form → `POST /api/messages` → dashboard inbox; bank accounts (`BankAccounts` ← dashboard `bank-accounts`); phones/WhatsApp/email from `SITE_CONFIG.contact` | TODO-PORT |
| 18 | `[lang]/cart/page.tsx` | `/cart` | `/cart` | Cart (`lib/minbar/cart.ts`), team support, upsells (cart settings), "repeat last donation" (from the donor's last real donation, not `localStorage`) | TODO-PORT |
| 19 | `[lang]/checkout/page.tsx` | `/checkout` | `/checkout` | Checkout + payments (Albaraka, PayFor, Stripe; bank transfer), monthly, gift option, donor details, sign-in | TODO-PORT |
| 20 | `[lang]/thank-you/page.tsx` | `/thank-you/[donationId]` | `/success/[id]` (+ payment-state pages) | Verified success page (only after confirmed payment), receipt/certificate links, share/WhatsApp. Gateways redirect to `/success/{id}` today → QUESTION: move gateway return URLs to `/thank-you/{id}` or keep `/success` as an alias | TODO-PORT |
| 21 | `[lang]/account/page.tsx` | `/account` | `/account` (+ `/profile`) | Donor account: donation history, recurring plans, saved cards, documents (auth, `components/minbar/account/*`) | TODO-PORT |

## Other route-level files in the design

| Design file | New file in this app | Minber feature behind it (or NEW) | Status |
|---|---|---|---|
| `[lang]/not-found.tsx` | `app/[locale]/not-found.tsx` | Next.js not-found | TODO-PORT |
| `[lang]/layout.tsx` (Header, Footer, `MobileDonateBar`, `GivingAssistant`, `CurrencySwitcher`, `LangSwitcher`, WhatsApp) | `app/[locale]/layout.tsx`, `components/minbar/shell/*` | Header, footer, the mobile donate bar and the desktop WhatsApp button are built from the design (`components/minbar/shell/*`, `components/brand/*`, `Shell` messages), with the same cart, currency, locale, account and admin logic as before. Their links to unbuilt pages (about, quds, lamps, teachers-day, media, reports, vision) are left out (`route: null`) until each page exists. The donate CTA points to `/projects` until the home `#donate` card is ported. `GivingAssistant` ← AI concierge (restyle pending) | SHELL DONE |
| `robots.ts` | `app/robots.ts` | Existing SEO (`lib/seo.ts`, `SITE_INDEXING`) | TODO-PORT |
| `sitemap.ts` | `app/sitemap.ts` / `lib/sitemap.ts` | Existing multi-locale sitemap; must list the 21 design routes | TODO-PORT |

## App routes with no design page

Every one of these is a Minber route; the design has nothing for it. Each needs a decision.

| Current route | What it is | Proposal |
|---|---|---|
| `/success/[id]`, `/payment-processing`, `/payment-pending`, `/payment-pending/[id]`, `/payment-failed`, `/payment-cancelled`, `/donation-failed` | Gateway return and payment-state pages | Keep the function. Restyle them with the design's `PageHero` + `CheckoutSteps` language. QUESTION: fold them into `/thank-you` |
| `/bank-transfer`, `/bank-accounts` | Bank-transfer donation + receipt upload, IBAN list | Keep. The design shows them as `BankTransferBox` in checkout and `BankAccounts` in contact. QUESTION: keep a standalone page |
| `/receipt/[donationId]`, `/certificates/*` | Printable documents | Replaced by `/documents`. Keep the old URLs as redirects (emails already link to them) |
| `/blog`, `/blog/[postId]`, `/blog/category/[categoryId]` | Articles | QUESTION: merge into `/news` or keep |
| `/campaigns`, `/campaign/[id]`, `/category/[id]` | Legacy project routes | Redirect to `/projects` / `/projects/[slug]` |
| `/gift`, `/gift/open/[kind]/[id]` | Gift a donation + recipient view | QUESTION: keep as a generic gift flow besides `/teachers-day` |
| `/msharya-alqds-alwqfy` | Waqf (Minber copy and figures) | QUESTION (BASE_PLAN): not in the design |
| `/ramadan` | Ramadan scheduled giving | QUESTION: not in the design |
| `/courses`, `/publications`, `/video-programmes` | Minber content sections | QUESTION. `/media` covers videos; drop or keep the rest |
| `/zakat-calculator` | Zakat calculator | Replaced by `/zakat`, with a redirect |
| `/recurring-donation` | Recurring page | Replaced by `/monthly`, with a redirect |
| `/contact-us`, `/bagislar`, `/bagislar/[slug]` | Minber slugs | Replaced by `/contact`, `/projects`, `/projects/[slug]`. QUESTION: are 301 redirects needed (no Burak traffic on these yet)? |
| `/search` | Site search | QUESTION: not in the design |
| `/profile`, `/auth/*` | Profile and sign-in | Keep (needed by `/account` and checkout). Restyle to the design |
| `/privacy`, `/terms`, `/cookie-policy`, `/donation-policy`, `/accessibility` | Legal pages | Keep (required). The design has no legal pages, so use its `PageHero` + text layout. QUESTION: Burak's legal text |
| `/maintenance`, `/error` | System pages | Keep. Restyle |

## DECISIONS (resolved 2026-12-03)

The owner asked to apply the recommended option for every QUESTION. These answers are final; the inline QUESTION markers above are kept only for history.

1. **URL scheme:** use the design's slugs. Add permanent (308) redirects from every replaced Minber route: `/bagislar[/slug]` → `/projects[/slug]`, `/campaigns`, `/campaign/[id]`, `/category/[id]` → `/projects…`, `/contact-us` → `/contact`, `/zakat-calculator` → `/zakat`, `/recurring-donation` → `/monthly`, `/about-us` → `/about`, `/success/[id]` → `/thank-you/[id]`, `/receipt/*` and `/certificates/*` → `/documents`. Before launch, crawl the live burakdernegi.org and add redirects for its URLs too.
2. **Design data** (CLAUDE.md: no static data files):
   - Projects become campaigns, seeded by a script.
   - News becomes posts in the `news` category.
   - The 8 landmarks become posts in a new `quds-landmarks` post category; the post slug is the landmark id.
   - The Quds library uses the existing booklets (books) and videos systems.
   - Homepage stats and pillars go in homepage settings so the dashboard can edit them.
   - Fixed brand copy (headings, about story, page intros) goes in next-intl messages in all 8 locales.
3. **Region and kind** (revised while porting the projects pages): the CMS already names these through categories, the identities its catalogue navigation matches, so no super-categories are needed.
   - Design `region` comes from the campaign's region category: `region-al-quds`/`region-al-aqsa` → quds; `region-gaza`/`region-palestine` → gaza.
   - Design `kind` comes from a cause category whose slug names it (`type-food`, `food`…); its label is the category's name.
   - Zakat campaigns are the ones in the category bound to the zakat page template.
   - Logic: `lib/minbar/brand-projects.ts`. The seed script must create these categories.
4. **Lamps:**
   - The `qanadeel-al-aqsa` campaign has a $10 unit price, and one lamp is one unit (item quantity).
   - The dedication (name and message) is stored with the existing gift fields on the donation item.
   - The "lamps lit" counter is the campaign's confirmed total ÷ unit price, computed on the server and cached.
   - The certificate uses the gift/thanks certificate pipeline with a lamp variant.
5. **Teachers day:** use the gift system with a `teacher` dedication type. The optional teacher name, subject and student name are added to the gift record, one small Prisma change.
6. **Thank-you and documents:**
   - Gateways return to `/thank-you/[id]`.
   - Receipt and certificate links (emails included) point to `/documents?donation=…&t=…`.
   - Old URLs redirect (see 1).
   - The payment-state pages (processing, pending, failed, cancelled, donation-failed) stay as functional pages, restyled with the design's `PageHero` + `CheckoutSteps`.
7. **Reports page:**
   - Money totals by region and kind are computed from confirmed donations.
   - Figures that are not in donation data (beneficiaries, items delivered) and the report PDFs are entered in the dashboard reports CMS.
8. **Unmapped Minber routes:**
   - **Keep:**
     - `/gift` and `/gift/open/*`: they back lamps and teachers-day.
     - `/bank-transfer`: receipt upload, linked from the checkout `BankTransferBox`.
     - `/profile` and `/auth/*`.
     - Legal pages, `/maintenance` and `/error`: restyled. Legal text is generic, uses `SITE_CONFIG` and must be reviewed by Burak.
   - **Redirect:**
     - `/bank-accounts` → `/contact#bank-accounts`.
     - `/blog/*` → `/news/*`; all posts use `/news/[slug]`.
     - `/video-programmes` → `/media`.
   - **Remove the public pages** (they are not in the design), with redirects:
     - `/msharya-alqds-alwqfy`, `/ramadan`, `/courses`, `/publications` → `/projects`;
     - `/search` → `/projects`.
   - The backend and dashboard parts of removed pages go in a later cleanup step, and only where nothing else uses them.
9. **Broken project slugs:** fix them when seeding:
   - `httpsexamplecomgaza-wells-project` → `gaza-wells-project`;
   - `httpsburakdernegiorggazze-cadir` → `gazze-cadir`;
   - `httpsburakdernegiorgev-onarim` → `ev-onarim`.

## Port log

### 2026-12-03: projects, project detail, zakat, monthly (rows 2–5)
- **Routes:** `/projects`, `/projects/[slug]`, `/zakat` and `/monthly` replace `/bagislar`, `/zakat-calculator` and `/recurring-donation`. The old slugs 301 through `LEGACY_SLUGS`.
- **Data:** cards, explorer, quick donate and region giving read live campaigns through `lib/minbar/brand-projects.ts`.
  - Donors: paid donation items.
  - "Urgent": an active urgent banner points at the campaign.
  - "Featured": the campaign has a dashboard priority.
  - "Regular giving": the campaign recommends monthly.
  - Amounts, share campaigns, the minimum gift and the basket row use the existing hooks.
- **FAQs:** zakat and monthly FAQs are dashboard FAQs with page `zakat` / `monthly`. The section hides when there are none.
- **Monthly duration:** recurring plans have no fixed length in this app, so the design's 3–12 month picker is not offered. The donor picks the charge day; the summary shows a year of giving. The strings that promised a duration were reworded in all 8 locales.
- **Kept beyond the design:** the project page keeps campaign updates (`#updates`), because update emails link to them. Programme (super-category) pages still render at `/projects/[slug]` with the Minber layout.
- **Follow-ups:**
  - The dashboard's public-page preview (`PublicPagePreview.tsx`) still renders the old Minber components for these pages.
  - The project page no longer shows donor comments or the photo gallery, which the design does not have.

### 2026-12-03: lamps, quds, quds/[id], teachers-day, about, volunteer, reports, documents (rows 6–10, 14–16)
- **Routes:** route keys `about`, `quds`, `qudsLandmark` (`/quds/<id>`), `lamps`, `teachersDay`, `reports`, `documents` (noindex). The header, footer and top strip now link to them; only `/media` stays hidden. The new pages are in the dashboard SEO registry.
- **Lamps:**
  - Runs on the campaign `qanadeel-al-aqsa` (`lib/minbar/brand-campaigns.ts`), configured as a shares campaign: share price = price of one lamp, shares sold = lamps lit. A plain amount campaign also works.
  - A dedication name makes the basket row a gift with no delivery, so the certificate is issued in that name. The chosen dedication type is stored as the gift message.
- **Teachers' Day:**
  - The education campaigns (cause `education`/`quran`), on the gift system with no schema change. The teacher is the recipient; the card has occasion `teacher` (new in `GIFT_OCCASIONS`, labelled in dashboard gift settings), the student as signature and the subject as headline.
  - Both pages show the design's live certificate preview (`components/brand/CertificatePreview.tsx`). There is no QR code: the `qrcode` package is not installed.
- **Quds:**
  - Landmarks are posts in the post category `quds-landmarks` (slug = landmark id), edited in the dashboard posts editor (`lib/minbar/quds-landmarks.ts`).
  - Map hotspot positions are code; landmarks without a post show a label only, and `/quds/<id>` 404s without a post.
  - The library uses booklets and videos (videos matched by region tag). Projects are live Al-Quds campaigns.
- **About:**
  - Brand copy comes from messages, with `{year}` from `SITE_CONFIG.foundedYear`. The intro video is `SITE_CONFIG.introVideo` (photo fallback).
  - The stats grid is left out: there is no editable source for projects or beneficiaries counts.
- **Volunteer:** the design's 4-step form posts to `POST /api/messages` (subject `VOLUNTEERING`). The extra answers go into the message body; sign-in is still required by the API.
- **Reports:**
  - Money totals by cause and region and the year's figures are computed from paid donation items (`lib/minbar/impact.ts`).
  - Annual reports come from the dashboard reports CMS.
- **Documents:** `/documents?donation=<id>&t=<token>` (or `<id>-<token>`). It uses the same access check as the receipt and certificate pages (checked before issuing documents), with tabs for the receipt, the thank-you certificate and each waqf certificate. Gift certificates are PDF buttons.
- **FAQs:** the lamps FAQ is dashboard FAQs with page `lamps`.
- **Follow-ups:**
  - Beneficiaries and items-delivered figures need a field in the reports CMS (e.g. `Report.figures`) plus a dashboard input. Until then those tiles and the about stats are hidden.
  - The about hero sentence still quotes the design's "600+ projects / over one million beneficiaries". Confirm these figures.
  - Point emails, WhatsApp document buttons, the success page and the account page at `/documents`, and redirect `/receipt/*` and `/certificates/*` to it (decision 6). The old routes still work.
  - `/quds/<id>` pages are not in the sitemap yet.
  - Seed or create the `quds-landmarks` posts, the lamps campaign, and the `education`/`quran` cause categories.
  - Unused: the old `volunteer` namespace keys (only its metadata title remains) and the `.vl-*` CSS.
