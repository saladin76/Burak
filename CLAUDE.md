# CLAUDE.md: Burak Foundation web app

Rules for every session in this repo. Also read [AGENTS.md](AGENTS.md): this is Next.js 16, so check `node_modules/next/dist/docs/` before writing Next code.

## Project
- This is the full web app (public site + dashboard) for **Burak Foundation** (مؤسسة البراق, burakdernegi.org).
- It started as a copy of the Minber al-Aqsa app. The base audit, final decisions and open QUESTIONs are in [docs/BASE_PLAN.md](docs/BASE_PLAN.md).
- **Design source of truth: `../Burak-design`.** It is read-only: never edit, format or write files there.

## Final decisions (see docs/BASE_PLAN.md)
- Fully separate project: its own dashboard, database and deploy. Share no DB, Vercel project, crons or secrets with Minber.
- Payments: **Albaraka, PayFor, Stripe only.** Do not add or keep any other gateway, including PayPal.
- Languages, exactly 8: **ar** (default, RTL), en, fr, tr, id, pt, es, de. Never add another.

## Converting the design
- The design uses **Tailwind 4** (`@theme` tokens in `app/globals.css`) and a **custom i18n** (`lib/dict/*.ts`, `[lang]` route segment, `lib/data*.ts`).
- Always convert to this project's stack:
  - Styles: **Tailwind 3** (`tailwind.config.ts`, `tailwind.public.config.ts`, CSS variables). Never install Tailwind 4 or `@tailwindcss/postcss`.
  - Text: **next-intl** (`app/[locale]`, `i18n/messages/<locale>.json`, `lib/locales.ts`). Never copy the design's dict system. Translate all 8 locales.
  - Data: hardcoded design data (`lib/data.ts`) becomes DB, CMS or dashboard data through the existing systems, not static files.
- Match the design visually (layout, spacing, palette, fonts, RTL). Reuse existing components when possible; restyle rather than rewrite.

## Keep Minber's systems
Keep and reuse these working systems: campaigns/projects, cart, checkout, payments, receipts, certificates, blog, account, auth and dashboard. Change their look and branding, not their logic, unless a task says otherwise.

## One identity source
The foundation's name, logos, colours, contacts, social accounts and SEO copy live only in [lib/site-config.ts](lib/site-config.ts). Import from it; never hardcode them in pages, emails, receipts, certificates or styles. Colours reach Tailwind and the CSS variables through the plugin in `tailwind.config.ts`.

## No Minber residue
No Minber names, logos, text, colors, contacts (emails, phones, addresses, IBANs, licence), domains (`minberiaksa.org*`, `minberiaksa.vercel.app`), social links or SEO may remain anywhere users, donors, search engines or emails can see. Internal `minbar` folder and identifier names are renamed in a planned step (see BASE_PLAN); don't rename them as a side effect of other tasks.

## After every task
1. Run `npm run typecheck:baseline` and `npm run lint:ci`. These are the repo's baseline-gated checks; there is no plain `typecheck` script. Fix every new error you introduced.
2. Commit with a clear message that describes the change.

## Fixes to shared code
If you fix a bug in shared, non-design code (payments, cart, auth, dashboard, lib/, api/ …), add an entry to [docs/BASE_FIXES.md](docs/BASE_FIXES.md) (create it if missing) with the date, the file path(s), what changed and why.
