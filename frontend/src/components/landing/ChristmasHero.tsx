/** Show from 1 December through 6 January (Twelfth Night). */
export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

const BULBS = 32;

const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 23 + 4) % 100}%`,
  size: 28 + (i % 4) * 10,
  delay: `${-1 * (i % 10) * 1.1}s`,
  duration: `${6 + (i % 5) * 0.8}s`,
  spin: `${8 + (i % 5)}s`,
  drift: `${i % 2 === 0 ? 28 + (i % 4) * 10 : -(24 + (i % 3) * 12)}px`,
  rest: `${8 + ((i * 17) % 72)}%`,
  opacity: 0.82 + (i % 3) * 0.06,
}));

function Snowflake({ size }: { size: number }) {
  return (
    <svg className="xmas-flake-shape" width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <g fill="white">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 32 32)`}>
            <rect x="29.5" y="4" width="5" height="28" rx="2.5" />
            <polygon points="32,12 22,20 27,20 32,16" />
            <polygon points="32,12 42,20 37,20 32,16" />
            <polygon points="32,20 24,28 28,27 32,23" />
            <polygon points="32,20 40,28 36,27 32,23" />
          </g>
        ))}
        <circle cx="32" cy="32" r="4.5" />
      </g>
    </svg>
  );
}

/** Soft snow and a string of lights across the homepage hero. Clicks pass through. */
export function ChristmasHero() {
  if (!isChristmasSeason()) return null;

  return (
    <div className="xmas-layer" aria-hidden>
      <div className="xmas-lights">
        {Array.from({ length: BULBS }, (_, i) => (
          <span
            key={i}
            className="xmas-bulb"
            style={{
              animationDuration: `${0.85 + (i % 6) * 0.28}s`,
              animationDelay: `${(i % 8) * 0.19}s`,
            }}
          />
        ))}
      </div>
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            opacity: flake.opacity,
            ["--flake-rest" as string]: flake.rest,
            ["--drift" as string]: flake.drift,
            ["--spin" as string]: flake.spin,
          }}
        >
          <Snowflake size={flake.size} />
        </span>
      ))}
    </div>
  );
}
