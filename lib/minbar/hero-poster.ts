import { SITE_CONFIG } from "@/lib/site-config";

/** One shared responsive descriptor for the first server hint and the rendered hero. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function heroPoster(locale: string): string {
  return SITE_CONFIG.logo.hero;
}
export function heroPosterSources(locale: string) {
  const src = heroPoster(locale);
  return {
    src,
    srcSet: `${SITE_CONFIG.logo.heroSmall} 512w, ${SITE_CONFIG.logo.hero} 1024w`,
    sizes: "(max-width: 900px) calc(100vw - 32px), 600px",
  };
}
