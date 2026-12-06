const HEAT_HOT = '#b56a58';
const HEAT_WARM = '#a88878';
const HEAT_COOL = '#7d8f9c';

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 520 280"
      role="img"
      aria-label="Pared térmica con flujo de calor de la cara caliente a la fría"
      className="h-auto w-full max-w-lg text-foreground"
    >
      <defs>
        <linearGradient id="hero-wall" x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0%" stopColor={HEAT_HOT} />
          <stop offset="50%" stopColor={HEAT_WARM} />
          <stop offset="100%" stopColor={HEAT_COOL} />
        </linearGradient>
      </defs>
      <rect x="158" y="36" width="204" height="184" rx="14" fill="url(#hero-wall)" opacity="0.85" />
      <rect x="158" y="36" width="204" height="184" rx="14" fill="none" stroke="currentColor" strokeOpacity="0.28" />
      {[0, 1, 2, 3].map((index) => (
        <line
          key={index}
          className="heat-flow"
          x1="372"
          x2="478"
          y1={72 + index * 36}
          y2={72 + index * 36}
          stroke={HEAT_COOL}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ animationDelay: `${index * 0.18}s` }}
        />
      ))}
      <text x="28" y="250" fill={HEAT_WARM} fontSize="15" fontWeight="700">
        30 °C
      </text>
      <text x="430" y="250" fill={HEAT_COOL} fontSize="15" fontWeight="700">
        18 °C
      </text>
      <text x="214" y="132" fill="currentColor" fontSize="16" fontWeight="800">
        Q = 432 W
      </text>
    </svg>
  );
}
