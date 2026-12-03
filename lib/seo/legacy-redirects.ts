/**
 * Permanent redirects for old URLs that still bring visitors. Add an entry when
 * a Burak Foundation URL changes; the query string (utm_*, fbclid, gclid) is kept.
 * Order matters: specific paths first, catch-alls last.
 */
export const LEGACY_REDIRECTS: { source: string; destination: string; permanent: boolean }[] = [];
