import { isNewYearSeason } from "@/components/landing/season";

const GOLD = "#C6B07A";
const GOLD_BRIGHT = "#D4C49A";
const GOLD_SOFT = "#B89A62";

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 1 14.8 9.2 23 12 14.8 14.8 12 23 9.2 14.8 1 12 9.2 9.2Z" />
    </svg>
  );
}

function starPath(cx: number, cy: number, outer: number, inner: number) {
  return Array.from({ length: 8 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 4;
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
  }).join(" ");
}

function CornerFan({ className }: { className?: string }) {
  const rays = Array.from({ length: 13 }, (_, i) => 4 + i * 6.6);
  return (
    <svg viewBox="0 0 88 88" fill="none" className={className} aria-hidden>
      {rays.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const len = i % 2 === 0 ? 74 : 58;
        return (
          <line
            key={deg}
            x1="5"
            y1="5"
            x2={5 + Math.cos(rad) * len}
            y2={5 + Math.sin(rad) * len}
            stroke={GOLD_SOFT}
            strokeWidth={i % 3 === 0 ? 1.35 : 0.9}
            strokeLinecap="round"
            opacity={i % 2 === 0 ? 0.95 : 0.7}
          />
        );
      })}
      <circle cx="5" cy="5" r="2.1" fill={GOLD_BRIGHT} />
    </svg>
  );
}

function ConfettiRibbon({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 56 78" fill="none" className={className} aria-hidden>
      <g transform={flip ? "translate(56 0) scale(-1 1)" : undefined}>
        <path
          d="M14 72c12-8 4-20 16-28 12-8 6-20 18-28"
          stroke={GOLD}
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          d="M16 70c10-7 4-17 14-24 10-7 5-17 15-24"
          stroke={GOLD_BRIGHT}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}

function ConfettiCurl({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden>
      <path
        d="M6 30c10-16 22-8 28-18 6-10 16-8 24 2"
        stroke={GOLD}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M8 28c9-13 19-7 25-16 5-8 13-7 21 1"
        stroke={GOLD_BRIGHT}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

function WillowTrails() {
  const trails = [
    { d: "M-2 12 C -18 48, -8 86, -22 138", w: 2.1, o: 0.95 },
    { d: "M4 14 C 16 52, 6 92, 18 146", w: 1.8, o: 0.9 },
    { d: "M-8 16 C -30 58, -14 100, -34 154", w: 1.5, o: 0.82 },
    { d: "M10 16 C 28 56, 16 102, 32 150", w: 1.45, o: 0.8 },
    { d: "M0 18 C -6 64, 8 108, -4 162", w: 1.3, o: 0.75 },
    { d: "M-12 18 C -36 70, -22 118, -40 168", w: 1.15, o: 0.68 },
    { d: "M14 18 C 36 68, 24 116, 42 166", w: 1.15, o: 0.68 },
  ];
  const sparks = [
    [-18, 46],
    [12, 58],
    [-26, 82],
    [20, 96],
    [-8, 118],
    [8, 132],
    [-32, 140],
    [28, 148],
  ] as const;

  return (
    <g>
      {trails.map((trail) => (
        <path
          key={trail.d}
          d={trail.d}
          stroke={GOLD_SOFT}
          strokeWidth={trail.w}
          strokeLinecap="round"
          opacity={trail.o}
        />
      ))}
      {sparks.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.35" fill={GOLD_BRIGHT} opacity="0.9" />
      ))}
    </g>
  );
}

function FireworkBurst({
  glowId,
  coreId,
  rayCount,
  radius,
  willow = false,
}: {
  glowId: string;
  coreId: string;
  rayCount: number;
  radius: number;
  willow?: boolean;
}) {
  const rays = Array.from({ length: rayCount }, (_, i) => i * (360 / rayCount));

  return (
    <g>
      <circle r={radius * 0.72} fill={`url(#${glowId})`} />
      {rays.map((angle, i) => {
        const len = radius * (i % 4 === 0 ? 1 : i % 2 === 0 ? 0.84 : 0.68);
        const width = i % 5 === 0 ? 2.15 : i % 2 === 0 ? 1.45 : 1.05;
        return (
          <g key={angle} transform={`rotate(${angle})`}>
            <line
              x1={radius * 0.08}
              y1="0"
              x2={len}
              y2="0"
              stroke={GOLD_BRIGHT}
              strokeWidth={width}
              strokeLinecap="round"
              opacity="0.78"
            />
            <circle cx={len + 2.4} cy="0" r={i % 3 === 0 ? 1.8 : 1.25} fill={GOLD_BRIGHT} />
          </g>
        );
      })}
      <circle r={radius * 0.16} fill={`url(#${coreId})`} />
      <circle r={radius * 0.07} fill="#E8DCC0" />
      {willow ? <WillowTrails /> : null}
    </g>
  );
}

function FireworkCluster({ idPrefix, className }: { idPrefix: string; className?: string }) {
  const glowId = `${idPrefix}-glow`;
  const coreId = `${idPrefix}-core`;
  const blurId = `${idPrefix}-blur`;

  return (
    <svg viewBox="0 0 420 360" fill="none" className={className} aria-hidden>
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6D7B0" stopOpacity="0.55" />
          <stop offset="28%" stopColor="#C6B07A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C6B07A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0E6C8" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#C6B07A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#B89A62" stopOpacity="0" />
        </radialGradient>
        <filter id={blurId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${blurId})`} opacity="0.32">
        <circle cx="168" cy="132" r="78" fill={`url(#${glowId})`} />
        <circle cx="292" cy="78" r="40" fill={`url(#${glowId})`} />
        <circle cx="78" cy="214" r="30" fill={`url(#${glowId})`} />
      </g>

      <g transform="translate(168 132)">
        <FireworkBurst glowId={glowId} coreId={coreId} rayCount={42} radius={108} willow />
      </g>
      <g transform="translate(292 78) scale(0.52)">
        <FireworkBurst glowId={glowId} coreId={coreId} rayCount={28} radius={92} />
      </g>
      <g transform="translate(78 214) scale(0.38)">
        <FireworkBurst glowId={glowId} coreId={coreId} rayCount={22} radius={78} />
      </g>
      <g transform="translate(248 198) scale(0.28)">
        <FireworkBurst glowId={glowId} coreId={coreId} rayCount={18} radius={70} />
      </g>
      <g transform="translate(118 62) scale(0.22)">
        <FireworkBurst glowId={glowId} coreId={coreId} rayCount={16} radius={64} />
      </g>

      <polygon points={starPath(318, 148, 7, 2.4)} fill={GOLD_BRIGHT} opacity="0.9" />
      <polygon points={starPath(92, 108, 5.5, 1.8)} fill={GOLD_SOFT} opacity="0.85" />
      <polygon points={starPath(214, 248, 4.8, 1.6)} fill={GOLD_BRIGHT} opacity="0.8" />
      <circle cx="336" cy="196" r="2.2" fill={GOLD_BRIGHT} opacity="0.85" />
      <circle cx="142" cy="188" r="1.7" fill={GOLD} opacity="0.8" />
      <circle cx="268" cy="42" r="1.8" fill={GOLD_BRIGHT} opacity="0.7" />
      <circle cx="54" cy="156" r="1.5" fill={GOLD_SOFT} opacity="0.75" />
    </svg>
  );
}

function ArtDecoFrame({ compact = false }: { compact?: boolean }) {
  const inset = compact ? "inset-2.5" : "inset-2 sm:inset-3";
  const fan = compact ? "h-12 w-12" : "h-14 w-14 sm:h-[4.75rem] sm:w-[4.75rem]";

  return (
    <div className={`pointer-events-none absolute ${inset}`} aria-hidden>
      <div className="absolute inset-0 border border-[#c6b07a]/70" />
      <div className="absolute inset-[6px] border border-[#d4c49a]/30" />
      <CornerFan className={`absolute -top-1.5 -left-1.5 ${fan}`} />
      <CornerFan className={`absolute -top-1.5 -right-1.5 ${fan} rotate-90`} />
      <CornerFan className={`absolute -bottom-1.5 -left-1.5 ${fan} -rotate-90`} />
      <CornerFan className={`absolute -right-1.5 -bottom-1.5 ${fan} rotate-180`} />
    </div>
  );
}

function GoldGlow({ tone = "hero" }: { tone?: "hero" | "footer" }) {
  const left =
    tone === "hero"
      ? "radial-gradient(circle at 12% 22%, rgba(198, 176, 122, 0.14) 0%, rgba(11, 46, 34, 0) 42%), radial-gradient(circle at 10% 72%, rgba(198, 176, 122, 0.1) 0%, rgba(11, 46, 34, 0) 40%)"
      : "radial-gradient(circle at 12% 78%, rgba(198, 176, 122, 0.1) 0%, rgba(26, 29, 31, 0) 48%)";
  const right =
    tone === "hero"
      ? "radial-gradient(circle at 88% 22%, rgba(198, 176, 122, 0.14) 0%, rgba(11, 46, 34, 0) 42%), radial-gradient(circle at 90% 72%, rgba(198, 176, 122, 0.1) 0%, rgba(11, 46, 34, 0) 40%)"
      : "radial-gradient(circle at 88% 78%, rgba(198, 176, 122, 0.1) 0%, rgba(26, 29, 31, 0) 48%)";
  const centre =
    tone === "hero"
      ? "radial-gradient(circle at 50% 18%, rgba(198, 176, 122, 0.08) 0%, rgba(17, 66, 50, 0) 55%), radial-gradient(circle at 50% 68%, rgba(198, 176, 122, 0.06) 0%, rgba(17, 66, 50, 0) 50%)"
      : "radial-gradient(circle at 50% 18%, rgba(198, 176, 122, 0.08) 0%, rgba(26, 29, 31, 0) 58%)";

  return (
    <>
      <div className="pointer-events-none absolute inset-0" style={{ background: centre }} aria-hidden />
      <div className="pointer-events-none absolute inset-0" style={{ background: left }} aria-hidden />
      <div className="pointer-events-none absolute inset-0" style={{ background: right }} aria-hidden />
    </>
  );
}

function BokehAndRibbons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="ny-animate-float absolute top-10 left-[16%] h-10 w-10 rounded-full bg-[#c6b07a]/18 blur-md" />
      <span className="ny-animate-float-delayed absolute top-[38%] left-[8%] h-16 w-16 rounded-full bg-[#c6b07a]/12 blur-lg" />
      <span className="ny-animate-float-delayed absolute top-8 left-[28%] h-6 w-6 rounded-full bg-[#d4c49a]/16 blur-md" />
      <span className="ny-animate-float-delayed absolute top-12 right-[15%] h-12 w-12 rounded-full bg-[#c6b07a]/16 blur-md" />
      <span className="ny-animate-float absolute top-[58%] right-[8%] h-16 w-16 rounded-full bg-[#c6b07a]/12 blur-lg" />
      <span className="ny-animate-float absolute right-[27%] top-[48%] h-7 w-7 rounded-full bg-[#d4c49a]/14 blur-md" />
      <span className="ny-animate-float-delayed absolute bottom-[18%] left-[14%] h-14 w-14 rounded-full bg-[#c6b07a]/12 blur-lg" />
      <span className="ny-animate-float absolute right-[12%] bottom-[14%] h-12 w-12 rounded-full bg-[#c6b07a]/12 blur-md" />
      <span className="absolute top-[46%] left-[7%] h-2 w-2 rounded-full bg-[#d4c49a]/70" />
      <span className="absolute top-[34%] right-[8%] h-1.5 w-1.5 rounded-full bg-[#d4c49a]/65" />
      <span className="absolute top-[62%] left-[22%] h-1.5 w-1.5 rounded-full bg-[#c6b07a]/70" />
      <span className="absolute top-[72%] right-[21%] h-1.5 w-1.5 rounded-full bg-[#c6b07a]/70" />
      <span className="absolute bottom-[12%] left-[46%] h-2 w-2 rounded-full bg-[#d4c49a]/55" />

      {compact ? null : (
        <>
          <div className="ny-animate-float absolute top-4 left-[24%]">
            <ConfettiRibbon className="h-14 w-10 rotate-12" />
          </div>
          <div className="ny-animate-float-delayed absolute top-8 left-[33%]">
            <ConfettiCurl className="h-10 w-14 -rotate-6" />
          </div>
          <div className="ny-animate-float absolute top-[36%] left-[4%]">
            <ConfettiRibbon className="h-16 w-12 -rotate-12" flip />
          </div>
          <div className="ny-animate-float-delayed absolute top-[48%] left-[18%]">
            <ConfettiCurl className="h-11 w-14 rotate-12" />
          </div>
          <div className="ny-animate-float-delayed absolute top-5 right-[23%]">
            <ConfettiRibbon className="h-14 w-10 -rotate-12" flip />
          </div>
          <div className="ny-animate-float absolute top-9 right-[32%]">
            <ConfettiCurl className="h-10 w-14 rotate-6" />
          </div>
          <div className="ny-animate-float absolute top-[40%] right-[5%]">
            <ConfettiRibbon className="h-16 w-12 rotate-12" />
          </div>
          <div className="ny-animate-float-delayed absolute top-[52%] right-[16%]">
            <ConfettiCurl className="h-11 w-14 -rotate-12" />
          </div>
          <div className="ny-animate-float-delayed absolute bottom-[22%] left-[8%] hidden sm:block">
            <ConfettiRibbon className="h-16 w-11 -rotate-45" />
          </div>
          <div className="ny-animate-float absolute right-[10%] bottom-[20%] hidden sm:block">
            <ConfettiRibbon className="h-16 w-11 rotate-45" flip />
          </div>
          <div className="ny-animate-float absolute bottom-[10%] left-[28%] hidden sm:block">
            <ConfettiCurl className="h-10 w-14 rotate-6" />
          </div>
          <div className="ny-animate-float-delayed absolute right-[30%] bottom-[8%] hidden sm:block">
            <ConfettiCurl className="h-10 w-14 -rotate-6" />
          </div>
        </>
      )}
    </div>
  );
}

function BadgeFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 18"
      className={`h-4 w-44 text-[#c6b07a] sm:h-5 sm:w-56 ${flip ? "mt-1.5" : "mb-1.5"}`}
      aria-hidden
    >
      <g transform={flip ? "translate(0 18) scale(1 -1)" : undefined}>
        <path
          d="M16 13c16-11 34-11 52 0 10 6 18 6 28 0 18-11 36-11 52 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M28 15c14-7 28-7 42 0M150 15c14-7 28-7 42 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.8"
        />
        <path d="M110 2.5 112.4 7.9 118.2 8.3 113.7 12.1 115.2 17.7 110 14.6 104.8 17.7 106.3 12.1 101.8 8.3 107.6 7.9Z" fill="currentColor" />
      </g>
    </svg>
  );
}

export function NewYearHeroDecor() {
  if (!isNewYearSeason()) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <GoldGlow />
      <ArtDecoFrame />
      <div className="ny-animate-firework-left absolute top-0 -left-4 h-[13.5rem] w-[13.5rem] sm:left-0 sm:h-[22rem] sm:w-[22rem] lg:h-[26rem] lg:w-[26rem]">
        <FireworkCluster idPrefix="ny-hero-left" className="h-full w-full" />
      </div>
      <div className="ny-animate-firework-right absolute top-0 -right-4 h-[13.5rem] w-[13.5rem] sm:right-0 sm:h-[22rem] sm:w-[22rem] lg:h-[26rem] lg:w-[26rem]">
        <FireworkCluster idPrefix="ny-hero-right" className="h-full w-full" />
      </div>
      <div className="absolute top-[38%] -left-6 hidden h-44 w-44 opacity-70 sm:block lg:h-56 lg:w-56">
        <FireworkCluster idPrefix="ny-hero-mid-left" className="h-full w-full" />
      </div>
      <div className="absolute top-[38%] -right-6 hidden h-44 w-44 -scale-x-100 opacity-70 sm:block lg:h-56 lg:w-56">
        <FireworkCluster idPrefix="ny-hero-mid-right" className="h-full w-full" />
      </div>
      <div className="absolute bottom-2 left-0 h-36 w-36 opacity-60 sm:left-4 sm:h-48 sm:w-48 lg:h-56 lg:w-56">
        <FireworkCluster idPrefix="ny-hero-bot-left" className="h-full w-full" />
      </div>
      <div className="absolute right-0 bottom-2 h-36 w-36 -scale-x-100 opacity-60 sm:right-4 sm:h-48 sm:w-48 lg:h-56 lg:w-56">
        <FireworkCluster idPrefix="ny-hero-bot-right" className="h-full w-full" />
      </div>
      <BokehAndRibbons />
    </div>
  );
}

export function NewYearFooterDecor() {
  if (!isNewYearSeason()) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <GoldGlow tone="footer" />
      <ArtDecoFrame compact />
      <FireworkCluster
        idPrefix="ny-footer-left"
        className="absolute bottom-0 left-0 h-32 w-32 opacity-55 sm:left-2 sm:h-44 sm:w-44"
      />
      <FireworkCluster
        idPrefix="ny-footer-right"
        className="absolute right-0 bottom-0 h-32 w-32 -scale-x-100 opacity-55 sm:right-2 sm:h-44 sm:w-44"
      />
      <BokehAndRibbons compact />
    </div>
  );
}

export function NewYearBadge() {
  if (!isNewYearSeason()) return null;

  return (
    <div className="ny-animate-badge-drop mb-4 inline-flex flex-col items-center sm:mb-5" role="status">
      <BadgeFlourish />
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-6 h-9 w-8 -translate-y-1/2 bg-[#c6b07a] sm:-left-8 sm:h-10 sm:w-9"
          style={{ clipPath: "polygon(0 0, 100% 18%, 100% 82%, 0 100%, 28% 50%)" }}
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-6 h-9 w-8 -translate-y-1/2 bg-[#c6b07a] sm:-right-8 sm:h-10 sm:w-9"
          style={{ clipPath: "polygon(0 18%, 100% 0, 72% 50%, 100% 100%, 0 82%)" }}
        />
        <div className="relative z-10 flex items-center gap-2 overflow-hidden border-2 border-[#c6b07a]/85 bg-gradient-to-r from-[#133a2b] via-[#1b4d3a] to-[#133a2b] px-5 py-2 shadow-[0_0_16px_rgba(198,176,122,0.18)] sm:gap-3 sm:px-10 sm:py-2.5">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="ny-animate-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-[#d4c49a]/20 to-transparent" />
          </div>
          <SparkleIcon className="relative h-4 w-4 animate-pulse text-[#c6b07a] sm:h-5 sm:w-5" />
          <span className="relative bg-gradient-to-r from-[#d8cba0] via-[#c6b07a] to-[#d8cba0] bg-clip-text text-sm font-bold tracking-[0.2em] text-transparent sm:text-xl">
            HAPPY NEW YEAR 2027
          </span>
          <SparkleIcon className="relative h-4 w-4 animate-pulse text-[#c6b07a] sm:h-5 sm:w-5" />
        </div>
      </div>
      <BadgeFlourish flip />
    </div>
  );
}
