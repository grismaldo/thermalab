const HOT = '#c45c4a';
const COLD = '#6f8c9a';

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 520 280"
      role="img"
      aria-label="Pared a 30 °C a la izquierda y 18 °C a la derecha. El calor cruza en línea recta hacia el lado frío."
      className="h-auto w-full max-w-lg text-foreground"
    >
      <defs>
        <linearGradient id="hero-wall" x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0%" stopColor={HOT} />
          <stop offset="100%" stopColor={COLD} />
        </linearGradient>
        <marker id="hero-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={COLD} />
        </marker>
      </defs>
      <rect x="158" y="36" width="204" height="184" rx="14" fill="url(#hero-wall)" />
      <rect x="158" y="36" width="204" height="184" rx="14" fill="none" stroke="currentColor" strokeOpacity="0.28" />
      {[0, 1, 2].map((index) => (
        <line
          key={index}
          x1="378"
          x2="470"
          y1={88 + index * 40}
          y2={88 + index * 40}
          stroke={COLD}
          strokeWidth="4"
          strokeLinecap="round"
          markerEnd="url(#hero-arrow)"
        />
      ))}
      <text x="28" y="250" fill={HOT} fontSize="15" fontWeight="700">
        30 °C
      </text>
      <text x="430" y="250" fill={COLD} fontSize="15" fontWeight="700">
        18 °C
      </text>
      <text x="214" y="132" fill="currentColor" fontSize="16" fontWeight="800">
        Q = 432 W
      </text>
    </svg>
  );
}
