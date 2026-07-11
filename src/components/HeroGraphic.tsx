// Original abstract "digital network" illustration for the home page hero.
// Pure inline SVG (no external image assets), built from a node graph +
// orbit rings to evoke connected systems / AI / cloud without depicting
// anything literal. Recolored for a light background using the brand's
// teal / terracotta / gold palette.
export default function HeroGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      role="img"
      aria-label="Abstract illustration of a connected digital network"
    >
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#143c3c" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#143c3c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* orbit rings */}
      <circle cx="240" cy="240" r="110" fill="none" stroke="#ddd0bb" strokeWidth="1" opacity="0.9" />
      <circle cx="240" cy="240" r="190" fill="none" stroke="#ddd0bb" strokeWidth="1" opacity="0.6" />

      {/* faint circuit traces */}
      <g stroke="#ddd0bb" strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M40 60 H120 V110" />
        <path d="M440 70 H360 V115" />
        <path d="M30 420 H100 V375" />
        <path d="M450 410 H380 V370" />
      </g>

      {/* core glow */}
      <circle cx="240" cy="240" r="70" fill="url(#coreGlow)" />

      {/* hexagon connections from center */}
      <g stroke="#143c3c" strokeWidth="1.5" opacity="0.35">
        <line x1="240" y1="240" x2="390" y2="240" />
        <line x1="240" y1="240" x2="315" y2="369.9" />
        <line x1="240" y1="240" x2="165" y2="369.9" />
        <line x1="240" y1="240" x2="90" y2="240" />
        <line x1="240" y1="240" x2="165" y2="110.1" />
        <line x1="240" y1="240" x2="315" y2="110.1" />
      </g>

      {/* hexagon perimeter */}
      <polygon
        points="390,240 315,369.9 165,369.9 90,240 165,110.1 315,110.1"
        fill="none"
        stroke="#b8a48a"
        strokeWidth="1.5"
        opacity="0.8"
      />

      {/* satellite nodes + dashed links */}
      <g stroke="#143c3c" strokeWidth="1" strokeDasharray="4 5" opacity="0.3">
        <line x1="70" y1="80" x2="165" y2="110.1" />
        <line x1="415" y1="90" x2="315" y2="110.1" />
        <line x1="420" y1="390" x2="315" y2="369.9" />
        <line x1="65" y1="400" x2="165" y2="369.9" />
      </g>
      <g fill="#143c3c" opacity="0.85">
        <circle cx="70" cy="80" r="5" />
        <circle cx="415" cy="90" r="5" />
        <circle cx="420" cy="390" r="5" />
        <circle cx="65" cy="400" r="5" />
      </g>

      {/* hexagon nodes */}
      <circle cx="390" cy="240" r="9" fill="#143c3c" />
      <circle cx="315" cy="369.9" r="9" fill="#aa460a" />
      <circle cx="165" cy="369.9" r="9" fill="#143c3c" />
      <circle cx="90" cy="240" r="9" fill="#aa460a" />
      <circle cx="165" cy="110.1" r="9" fill="#be8c3c" />
      <circle cx="315" cy="110.1" r="9" fill="#143c3c" />

      {/* center node */}
      <circle cx="240" cy="240" r="16" fill="#ffffff" stroke="#143c3c" strokeWidth="2" />
      <circle cx="240" cy="240" r="6" fill="#143c3c" className="animate-pulse" />
    </svg>
  );
}
