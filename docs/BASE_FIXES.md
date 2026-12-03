# Base fixes

Bugs fixed in shared (non-design) code inherited from the Minber app. Newest first.

## 2026-12-03
- **`lib/utils.ts`** (`getUrl`): the production fallback for OG image links was `https://ub.cafe`, a leftover from an older template. It now falls back to `SITE_CONFIG.url`, so `/api/og` links point at the site when `NEXT_PUBLIC_WEB_URL` is unset.
