import type { Config } from "tailwindcss";
import stockColors from "tailwindcss/colors";
import plugin from "tailwindcss/plugin";
import { SITE_COLORS, SITE_FONTS, SITE_SHADES } from "./lib/site-config";

/* ── Colours: one source ───────────────────────────────────────────────────────────
 *
 * Every brand colour comes from the central site config (`lib/site-config.ts` →
 * `SITE_COLORS`). This file turns it into:
 *   - Tailwind theme colours (`deep`, `gold`, `brand-*`, neutrals …),
 *   - the accent ramps' CSS variables on `:root`,
 *   - the shadcn HSL tokens on `:root` (Button, Card, Input …),
 *   - the public-site tokens on `.mia-scope` (`--deep`, `--gold`, `--red` …).
 * No stylesheet hardcodes a brand hex value.
 *
 * Accent ramps: the teal/cyan/blue family maps onto the brand petrol ramp and
 * amber/yellow onto the brass ramp; every other hue keeps the stock Tailwind ramp
 * (reds stay red, so errors still read as errors). Each accent class resolves through
 * a CSS variable, so `.dash-vivid` (set by the dashboard shell only) can swap in the
 * stock ramps for charts and KPI cards. Opacity modifiers keep working through
 * `<alpha-value>`.
 */
const SHADES = SITE_SHADES;
type Ramp = Record<(typeof SHADES)[number], string>;
const { teal: TEAL, brass: BRASS, stone: STONE } = SITE_COLORS.ramps;
const stock = stockColors as unknown as Record<string, Ramp>;

const ACCENT_HUES = ["amber", "yellow", "emerald", "green", "teal", "cyan", "lime", "red", "rose", "pink", "blue", "sky", "indigo", "violet", "purple", "fuchsia", "orange"] as const;
const BRAND_ACCENTS: Record<string, Ramp> = {
	...Object.fromEntries(ACCENT_HUES.map((hue) => [hue, stock[hue]])),
	amber: BRASS, yellow: BRASS,
	teal: TEAL, cyan: TEAL, blue: TEAL, sky: TEAL,
};
const VIVID_ACCENTS: Record<string, Ramp> = Object.fromEntries(ACCENT_HUES.map((hue) => [hue, stock[hue]]));

function rgbTriplet(hex: string): string {
	const n = parseInt(hex.replace('#', ''), 16);
	return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** `#RRGGBB` → `H S% L%`, the form shadcn composes as `hsl(var(--token))`. */
function hslTriplet(hex: string): string {
	const n = parseInt(hex.replace('#', ''), 16);
	const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
	const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
	let h = 0, s = 0;
	if (max !== min) {
		const d = max - min;
		s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
		h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
		h /= 6;
	}
	return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function rgba(hex: string, alpha: number): string {
	return `rgba(${rgbTriplet(hex).replace(/ /g, ', ')}, ${alpha})`;
}

function accentVars(ramps: Record<string, Ramp>): Record<string, string> {
	const vars: Record<string, string> = {};
	for (const hue of ACCENT_HUES) {
		for (const shade of SHADES) vars[`--c-${hue}-${shade}`] = rgbTriplet(ramps[hue][shade]);
	}
	return vars;
}

const C = SITE_COLORS;

/** shadcn tokens for every primitive in the dashboard (light theme). */
function shadcnVars(): Record<string, string> {
	return {
		'--background': hslTriplet(C.ground),
		'--foreground': hslTriplet(C.ink),
		'--card': hslTriplet(C.white),
		'--card-foreground': hslTriplet(C.ink),
		'--popover': hslTriplet(C.white),
		'--popover-foreground': hslTriplet(C.ink),
		'--primary': hslTriplet(C.navy),
		'--primary-light': hslTriplet(C.soft),
		'--primary-foreground': hslTriplet(C.white),
		'--secondary': hslTriplet(C.accent),
		'--secondary-light': hslTriplet(TEAL[300]),
		'--secondary-foreground': hslTriplet(C.deep),
		'--muted': hslTriplet(C.groundAlt),
		'--muted-foreground': hslTriplet(C.muted),
		'--accent': hslTriplet(C.groundAlt),
		'--accent-foreground': hslTriplet(C.ink),
		'--destructive': hslTriplet(C.danger),
		'--destructive-foreground': hslTriplet(C.white),
		'--border': hslTriplet(STONE[200]),
		'--input': hslTriplet(STONE[200]),
		'--ring': hslTriplet(C.action),
		'--chart-1': hslTriplet(C.action),
		'--chart-2': hslTriplet(C.brass),
		'--chart-3': hslTriplet(C.success),
		'--chart-4': hslTriplet(C.navy),
		'--chart-5': hslTriplet(TEAL[300]),
	};
}

/** Public-site tokens, read by `styles/minbar/minbar.css` under `.mia-scope`. */
function siteVars(): Record<string, string> {
	return {
		'--deep': C.deep,
		'--navy': C.navy,
		'--gold': C.accent,
		'--gold-2': C.accentDark,
		/* Design-only tokens: real gold objects, urgent yellow, Dome tiles, waves. */
		'--brass': C.brass,
		'--flame': C.flame,
		'--sun': C.sun,
		'--tile': C.tile,
		'--cobalt': C.cobalt,
		...Object.fromEntries(C.waves.map((hex, i) => [`--wave-${i + 1}`, hex])),
		/* The design's action colour (donate buttons, urgent states). */
		'--red': C.action,
		'--red-2': C.actionDark,
		'--green': C.success,
		'--ivory': C.ground,
		'--sand': C.groundAlt,
		'--white': C.white,
		'--ink': C.ink,
		'--muted': C.muted,
		'--border': rgba(C.ink, 0.12),
		'--border-2': rgba(C.ink, 0.08),
	};
}

const accentColors = Object.fromEntries(
	ACCENT_HUES.map((hue) => [
		hue,
		Object.fromEntries(SHADES.map((shade) => [shade, `rgb(var(--c-${hue}-${shade}) / <alpha-value>)`])),
	]),
);

const brandVarsPlugin = plugin(({ addBase }) => {
	addBase({
		':root': { ...accentVars(BRAND_ACCENTS), ...shadcnVars() },
		'.dash-vivid': accentVars(VIVID_ACCENTS),
		'.mia-scope': siteVars(),
	});
});

export default {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		/**
  		 * The Burak faces (`SITE_FONTS` in `lib/site-config.ts`, files vendored by
  		 * `scripts/vendor-google-fonts.mjs`): IBM Plex Sans Arabic for body text in
  		 * every locale, Reem Kufi for headings and figures (`font-kufi`), Amiri for
  		 * verses (`font-naskh`). `arabic`, `latin` and `poppins` are kept as
  		 * aliases so existing classes follow the identity without a sweep.
  		 */
  		fontFamily: {
  			sans: ["var(--font-plex)", SITE_FONTS.stack.body],
  			arabic: ["var(--font-plex)", SITE_FONTS.stack.body],
  			latin: ["var(--font-plex)", SITE_FONTS.stack.body],
  			poppins: ["var(--font-plex)", SITE_FONTS.stack.body],
  			kufi: ["var(--font-kufi)", SITE_FONTS.stack.heading],
  			naskh: ["var(--font-amiri)", SITE_FONTS.stack.verse],
  		},
  		colors: {
  			/* ── Brand identity (from SITE_COLORS) ────────────────────────────────
			 * Role mapping:
			 *   navy/deep → chrome, primary actions    gold  → accents, highlights
			 *   burgundy  → the design's action colour (donate CTA)
			 * Legacy names (`burgundy`, `offwhite`) are kept so existing classes
			 * follow the palette without a sweep.
			 */
			deep: C.deep,
			navy: C.navy,
			soft: C.soft,
			burgundy: C.action,
			burgundyDark: C.actionDark,
			gold: C.accent,
			goldDark: C.accentDark,
			offwhite: C.ground,
			sand: C.groundAlt,
			ink: C.ink,
			ice: STONE[200],
			/* Design token names (`../Burak-design/app/globals.css` @theme), so
			   ported markup keeps its classes: `bg-night`, `text-wave-3`, `bg-accent-500`… */
			night: { DEFAULT: TEAL[900], 2: TEAL[800] },
			wave: Object.fromEntries(C.waves.map((hex, i) => [String(i + 1), hex])),
			tile: C.tile,
			cobalt: C.cobalt,
			sun: C.sun,
			flame: C.flame,
			brass: { DEFAULT: C.brass, ...BRASS },
			olive: C.success,
			// Brand scale: every `bg-brand-600` in the dashboard follows the logo petrol.
			brand: {
				DEFAULT: TEAL[700],
				dark: TEAL[800],
				...TEAL,
			},
			// Deliberately NOT named `accent`  that key is already the shadcn neutral-gray
			// token used by every `hover:bg-accent` ghost button.
			'brand-orange': {
				DEFAULT: BRASS[500],
				...BRASS,
			},

			/* ── Stock ramps, retuned ───────────────────────────────────────────────
			 * Each is replaced whole: `extend` merges one level deep, so a partial
			 * object would delete the shades it omits and break every class using one.
			 * Neutrals carry the brand tint so greys sit under the brand.
			 */
			slate: STONE, gray: STONE, zinc: STONE, neutral: STONE, stone: STONE,

			// Chromatic ramps resolve through CSS variables  brand by default, stock
			// ramps under `.dash-vivid`. See the note above.
			...accentColors,

			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				light: 'hsl(var(--primary-light))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				light: 'hsl(var(--secondary-light))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			/* shadcn's neutral `accent` (ghost hovers) plus the design's `accent-*`
  			   action scale (`bg-accent-500` = donate buttons). */
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))',
  				100: TEAL[100],
  				300: TEAL[300],
  				400: TEAL[400],
  				500: TEAL[500],
  				600: TEAL[600],
  				700: TEAL[900],
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)',
  			xl: 'calc(var(--radius) + 6px)',
  			pill: '999px'
  		},
  		/* Shadows are tinted with the brand ink rather than neutral black, so a
  		   card does not read as grey against the pale ground. */
  		boxShadow: {
  			soft: `0 2px 8px ${rgba(C.ink, 0.06)}`,
  			card: `0 18px 50px ${rgba(C.ink, 0.12)}`,
  			lift: `0 18px 50px ${rgba(C.ink, 0.12)}`,
  			pop: '0 22px 48px rgba(0, 0, 0, .28)',
  			cta: `0 12px 26px ${rgba(C.action, 0.32)}`
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
  		backgroundImage: {
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic':
  				'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
  		},
  	}
  },
  plugins: [
    require("tailwindcss-animate"),
    brandVarsPlugin,
  ],
} satisfies Config;
