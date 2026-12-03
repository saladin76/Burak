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
