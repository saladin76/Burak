import { SITE_COLORS as C, SITE_CONFIG, SITE_CONTACT, logoFor } from "@/lib/site-config";

/*
 * Brand motifs ported from the approved design (`../Burak-design/components/Motifs.tsx`):
 * the wordmark, the "giving rings" and "giving waves" of the 2025 identity guide,
 * the Dome of the Rock illustration, the eight-point star (khatam), the ornament
 * divider and the Jerusalem skyline. Brand colours come from `SITE_COLORS`; the
 * few remaining hex values are illustration paint (gilding, cypress, wall stone).
 */
const STONE = C.ramps.stone;
/* زخارف وعناصر الهوية المقدسية — كلها SVG خفيفة بلا صور */

/* الشعار الرسمي (من ملف Burak logo-Ar.pdf — دليل الهوية 2025). لا يُعاد رسمه ولا يُعدَّل. */
/** The foundation's wordmark: Arabic for `ar`, the Latin (Turkish) wordmark for every other locale. */
export function BurakLogo({ locale, light = false, className = "h-14" }: { locale: string; light?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG wordmark, no optimisation needed
    <img src={logoFor(locale, light)} alt={locale === "ar" ? SITE_CONFIG.name.ar : SITE_CONTACT.legalName} className={`${className} w-auto`} />
  );
}

/* «حلقات العطاء» — المفهوم الرسمي في دليل الهوية (ص 18): حلقات دائرية متقطّعة تنطلق من قبة الصخرة كموجات العطاء */
const RING_COLORS: string[] = [...C.waves];
export function GivingRings({
  className = "",
  rings = 7,
  palette = RING_COLORS,
  opacity = 1,
  spin = false,
  live = false,
}: {
  className?: string;
  rings?: number;
  palette?: string[];
  opacity?: number;
  spin?: boolean;
  /** حلقات حيّة: كل حلقة تدور ببطء باتجاه وسرعة مختلفين */
  live?: boolean;
}) {
  const C = 200;
  // أنماط تقطيع ثابتة (حتى تتطابق بين الخادم والمتصفح)
  const dashes = ["70 18 40 22", "120 26 60 30", "54 20 90 34", "160 30 44 24", "88 22 130 36", "200 40 70 28", "140 34 220 46", "260 44 90 30"];
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" style={{ opacity }}>
      <g fill="none" strokeLinecap="round" className={`${spin ? "origin-center animate-[spin_90s_linear_infinite]" : ""} ${live ? "ring-live" : ""}`}>
        {Array.from({ length: rings }, (_, i) => {
          const r = 34 + i * (160 / Math.max(1, rings - 1));
          const w = 7 + (i % 3) * 3;
          return (
            <g key={i} style={live ? ({ "--d": `${60 + i * 22}s` } as React.CSSProperties) : undefined}>
              <circle cx={C} cy={C} r={r} stroke={palette[i % palette.length]} strokeWidth={w} strokeDasharray={dashes[i % dashes.length]} transform={`rotate(${i * 47} ${C} ${C})`} />
              {i % 2 === 1 && <circle cx={C} cy={C} r={r + w} stroke={palette[(i + 3) % palette.length]} strokeWidth="1" opacity=".5" />}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* «موجات العطاء» — مفهوم الهوية: موجات تنطلق من قبة الصخرة والأقصى لتصل إلى المحتاجين */
const WAVES: string[] = [C.navy, C.action, C.waves[0], ...C.waves.slice(2)];
export function GivingWaves({
  className = "",
  rings = 7,
  stroke = 7,
  gap = 6,
  palette = WAVES,
  reverse = false,
  opacity = 1,
}: {
  className?: string;
  rings?: number;
  stroke?: number;
  gap?: number;
  palette?: string[];
  reverse?: boolean;
  opacity?: number;
}) {
  const W = 200;
  const H = 220;
  const step = stroke + gap;
  const arcs = Array.from({ length: rings }, (_, i) => {
    const w = W - stroke - i * step * 2;
    const h = H - stroke / 2 - i * step;
    if (w <= stroke * 2) return null;
    const x0 = (W - w) / 2;
    const r = w / 2;
    const top = H - h;
    const d = `M${x0} ${H}V${top + r}A${r} ${r} 0 0 1 ${x0 + w} ${top + r}V${H}`;
    const color = palette[(reverse ? rings - 1 - i : i) % palette.length];
    return <path key={i} d={d} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="butt" />;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" style={{ opacity }}>
      {arcs}
    </svg>
  );
}

/* قبة الصخرة — رسم توضيحي رئيسي */
export function DomeOfTheRock({ className = "", label = "" }: { className?: string; label?: string }) {
  const bodyArches = [132, 184, 236, 288, 340, 392, 444]
    .map((x) => `M${x} 342V306a12 12 0 0 1 24 0v36Z`)
    .join("");
  const drumWindows = [222, 246, 270, 294, 318, 342, 366]
    .map((x) => `M${x} 222v-22a6 6 0 0 1 12 0v22Z`)
    .join("");
  const merlons = Array.from({ length: 22 }, (_, i) => `M${i * 28} 372h16v-12h-16Z`).join("");
  return (
    <svg viewBox="0 0 600 430" className={className} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id="domeGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a87b1c" />
          <stop offset=".45" stopColor="#e9c766" />
          <stop offset="1" stopColor="#b8892a" />
        </linearGradient>
        <pattern id="tiles" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill={C.tile} />
          <path d="M8 1 15 8 8 15 1 8Z" fill={C.cobalt} opacity=".55" />
          <circle cx="8" cy="8" r="1.6" fill={STONE[100]} opacity=".8" />
        </pattern>
      </defs>

      {/* هالة ذهبية */}
      <circle cx="300" cy="170" r="160" fill={C.brass} opacity=".09" />
      <circle cx="300" cy="170" r="110" fill={C.brass} opacity=".08" />

      {/* الهلال والقمة */}
      <path d="M300 64V26" stroke={C.flame} strokeWidth="3" />
      <circle cx="300" cy="44" r="4" fill={C.flame} />
      <path d="M292 18a10 10 0 1 0 16 0 8 8 0 1 1-16 0Z" fill={C.flame} />

      {/* القبة */}
      <path d="M194 180c0-74 50-112 106-118 56 6 106 44 106 118Z" fill="url(#domeGold)" />
      <path d="M300 62c30 14 50 56 54 118" stroke="#fff2c4" strokeOpacity=".55" strokeWidth="4" fill="none" />
      <path d="M194 180h212" stroke="#7a5a0e" strokeWidth="3" />

      {/* الرقبة (الطبلة) */}
      <rect x="206" y="182" width="188" height="46" fill="url(#tiles)" />
      <path d={drumWindows} fill={C.navy} />
      <rect x="206" y="182" width="188" height="5" fill={C.flame} opacity=".8" />

      {/* الإفريز */}
      <rect x="98" y="228" width="404" height="10" rx="2" fill={STONE[200]} />

      {/* الجسم المثمن */}
      <rect x="106" y="238" width="388" height="116" fill="url(#tiles)" />
      <rect x="106" y="238" width="388" height="24" fill={C.navy} />
      <path d="M112 250h376" stroke={C.flame} strokeWidth="2" strokeDasharray="10 6" />
      <path d={bodyArches} fill={C.navy} stroke={C.flame} strokeWidth="1.5" />
      <path d="M106 238v116M494 238v116" stroke={C.flame} strokeWidth="2" opacity=".7" />

      {/* المصطبة */}
      <rect x="52" y="354" width="496" height="14" rx="2" fill={STONE[200]} />

      {/* السرو */}
      <path d="M58 358c-10-30-6-74 10-112 16 38 20 82 10 112Z" fill="#0f3a2e" />
      <path d="M522 358c-10-30-6-74 10-112 16 38 20 82 10 112Z" fill="#0f3a2e" />
      <path d="M86 358c-6-20-4-48 6-72 10 24 12 52 6 72Z" fill="#164a3a" />

      {/* سور القدس */}
      <path d={merlons} fill="#d6c7a8" />
      <rect x="0" y="372" width="600" height="58" fill="#d6c7a8" />
      <path
        d="M0 392h600M0 412h600M40 372v20M120 372v20M200 372v20M280 372v20M360 372v20M440 372v20M520 372v20M80 392v20M160 392v20M240 392v20M320 392v20M400 392v20M480 392v20M560 392v20"
        stroke="#b9a681"
        strokeWidth="1.2"
      />
      {/* باب العامود (مبسّط) */}
      <path d="M272 430v-34a28 28 0 0 1 56 0v34Z" fill={C.navy} />
      <path d="M266 430v-36a34 34 0 0 1 68 0v36" fill="none" stroke="#9c8a66" strokeWidth="3" />
    </svg>
  );
}

/* فاصل زخرفي: نجمة ثمانية بين خطين */
export function OrnamentDivider({ className = "", color = C.tile }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 20" className={className} aria-hidden="true">
      <path d="M0 10h78M122 10h78" stroke={color} strokeWidth="1.2" />
      <g transform="translate(100 10)" fill="none" stroke={color} strokeWidth="1.4">
        <rect x="-7" y="-7" width="14" height="14" />
        <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" />
      </g>
      <circle cx="84" cy="10" r="2" fill={color} />
      <circle cx="116" cy="10" r="2" fill={color} />
    </svg>
  );
}

/* نجمة ثمانية مفردة */
export function Khatam({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.3">
        <rect x="-8" y="-8" width="16" height="16" />
        <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
        <circle r="3" />
      </g>
    </svg>
  );
}

/* أفق القدس — للتذييل وأعلى الأقسام الداكنة */
export function QudsSkyline({ className = "", color = C.navy }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        fill={color}
        d="M0 120V84h40v-8h14v8h28v-8h14v8h40V60h10V48h6v12h10v24h60v-8h14v8h28v-8h14v8h56V70c0-22 18-38 40-40 22 2 40 18 40 40v14h36v-8h14v8h28V62h-6V54l16-14 16 14v8h-6v22h40v-8h14v8h28v-8h14v8h44V66h8V40h8V26h4v14h8v26h8v18h52v-8h14v8h28v-8h14v8h60c0-30 24-56 56-60V12h4v12c32 4 56 30 56 60h48v-8h14v8h28v-8h14v8h44V58h10V46h6v12h10v26h40v-8h14v8h28v-8h14v8H1440v36Z"
      />
    </svg>
  );
}
