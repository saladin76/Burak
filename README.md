# Burak Foundation — web app

Public site and dashboard for **Burak Foundation** (مؤسسة البراق, [burakdernegi.org](https://burakdernegi.org)).

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, next-intl, Prisma (MongoDB).
- Languages: `ar` (default, RTL), `en`, `fr`, `tr`, `id`, `pt`, `es`, `de`.
- Payments: Albaraka, PayFor, Stripe.

## Where things are

| What | Where |
|---|---|
| Brand identity (name, logos, colours, contacts, social, SEO) | [`lib/site-config.ts`](lib/site-config.ts): the only place to change it |
| Rules for contributors and AI sessions | [`CLAUDE.md`](CLAUDE.md) |
| Base plan, decisions, open questions | [`docs/BASE_PLAN.md`](docs/BASE_PLAN.md) |
| Fixes made to shared code | `docs/BASE_FIXES.md` |
| Approved design (read-only) | `../Burak-design` |

## Run

```bash
npm ci
npm run dev                 # http://localhost:3000
npm run typecheck:baseline  # type errors may not exceed typecheck-baseline.json
npm run lint:ci             # lint errors may not exceed lint-baseline.json
```

App icons and email logos are generated from the logo SVGs: `node scripts/build-brand-icons.mjs`.

## Database (fresh setup)

The app uses MongoDB through Prisma. MongoDB has no SQL migrations: `prisma db push` creates the collections and indexes from the schema, and a few idempotent scripts add the indexes Prisma cannot express. Prisma needs MongoDB running as a **replica set** (MongoDB Atlas is one; locally, start `mongod --replSet rs0` and run `rs.initiate()` once in `mongosh`).

1. Create an empty database and put its URL in `.env` (copy `.env.example` first):

   ```bash
   cp .env.example .env
   # DATABASE_URL="mongodb+srv://USER:PASS@cluster.example.net/burak?retryWrites=true&w=majority"
   ```

2. Create the collections and indexes, then seed:

   ```bash
   npm ci                      # also generates the Prisma clients
   SEED_ADMIN_EMAIL=admin@example.org SEED_ADMIN_PASSWORD='a long passphrase' npm run db:setup
   ```

   `db:setup` runs these steps, which can also be run on their own:

   | Command | What it does |
   |---|---|
   | `npm run db:push` | `prisma db push` for `prisma/schema.prisma` (collections and indexes). Only the main schema is pushed: pushing a second schema into the same database would offer to drop the first one's indexes |
   | `npm run db:indexes` | Integration-settings indexes (`prisma/mongodb-migrations/`), content-editor indexes, WhatsApp template indexes |
   | `npm run db:seed` | The seed below (`prisma/seed/seed.ts`; also run by `npx prisma db seed`) |

3. Sign in at `/auth/signin` with the admin email and password, then open `/dashboard`.

### What the seed creates

The seed is idempotent: run it again at any time. Records are matched by slug and updated in place, their translations are replaced, and nothing else is touched. It never creates donations, donors or payments.

- **Admin user** from `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` (at least 12 characters; optional `SEED_ADMIN_NAME`).
  - The password is set only when the user is created. If the email exists, the user is made an admin and the password is left alone.
  - Without `SEED_ADMIN_EMAIL` no admin is created.
- **Settings:** the `GlobalSettings` row (Saudi PayFor routing off) and the monthly-page settings (the design's monthly amounts and programmes).
- **Sample content from the approved design**, in all 8 languages (Arabic is the base record, the other seven are translations). Edit or delete it in the dashboard:
  - **Categories:** the region and cause categories the public pages read (`region-al-quds`, `region-gaza`, `region-palestine`, `type-<cause>`). `type-zakat` is bound to the zakat page.
  - **Campaigns:** 28 sample campaigns.
    - The Lamps of Al-Aqsa campaign (`qanadeel-al-aqsa`) is a shares campaign where one share is one lamp.
    - "Urgent" campaigns get an urgent banner with no placement.
  - **Posts:** the news posts, and the 8 Al-Aqsa landmark posts (category `quds-landmarks`, slug = landmark id).
  - **FAQs** for the zakat, monthly and lamps pages.
  - **Other content:** the bank accounts and the videos.

The sample texts and images live in `prisma/seed/design-data.json` and `prisma/seed/design-faqs.json`, so the seed does not need the design folder.

The 8 languages are configuration, not data: they live in `lib/locales.ts`.
