export default function AdharLogo({ className = "h-8 w-8", color = "#D62E5E" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
      data-testid="adhar-logo-mark"
    >
      <g stroke={color} strokeLinecap="round" strokeLinejoin="round">
        {/* outer circle */}
        <circle cx="100" cy="100" r="94" strokeWidth="5.5" />

        {/* rising sun behind the book */}
        <path strokeWidth="3.5" d="M73 68 A 27 27 0 0 1 127 68" />
        <g strokeWidth="3">
          <path d="M129.9 59.7 L145.4 55.6" />
          <path d="M126.7 52.0 L140.6 44.0" />
          <path d="M121.6 45.4 L132.9 34.1" />
          <path d="M115.0 40.3 L123.0 26.4" />
          <path d="M107.3 37.1 L111.4 21.6" />
          <path d="M99 36 L99 20" />
          <path d="M90.7 37.1 L86.6 21.6" />
          <path d="M83.0 40.3 L75.0 26.4" />
          <path d="M76.4 45.4 L65.1 34.1" />
          <path d="M71.3 52.0 L57.4 44.0" />
          <path d="M68.1 59.7 L52.6 55.6" />
        </g>

        {/* heart-shaped open book */}
        <path
          strokeWidth="5"
          d="M100 96 C 88 80, 70 72, 56 76 C 44 80, 42 92, 46 104 C 50 118, 62 134, 78 148 C 88 157, 96 162, 100 166 C 104 162, 112 157, 122 148 C 138 134, 150 118, 154 104 C 158 92, 156 80, 144 76 C 130 72, 112 80, 100 96 Z"
        />
        <path strokeWidth="4" d="M100 96 L100 166" />
        <g strokeWidth="3.5">
          <path d="M78 128 L92 142" />
          <path d="M72 120 L84 132" />
          <path d="M66 112 L76 122" />
        </g>

        {/* two open palms rising from the bottom */}
        <path
          strokeWidth="5"
          d="M72 192 C 54 160, 45 118, 47 88 Q 48 78, 55 78 Q 62 78, 62 88 L 62 74 Q 62 64, 69 64 Q 76 64, 76 74 L 76 82 Q 76 70, 83 70 Q 90 70, 90 80 L 90 92 Q 91 82, 98 84 Q 104 86, 102 96 C 98 120, 96 150, 96 186 C 90 190, 80 192, 72 192 Z"
        />
        <path
          strokeWidth="5"
          d="M128 192 C 146 160, 155 118, 153 88 Q 152 78, 145 78 Q 138 78, 138 88 L 138 74 Q 138 64, 131 64 Q 124 64, 124 74 L 124 82 Q 124 70, 117 70 Q 110 70, 110 80 L 110 92 Q 109 82, 102 84 Q 96 86, 98 96 C 102 120, 104 150, 104 186 C 110 190, 120 192, 128 192 Z"
        />
      </g>

      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontSize="24"
        fontWeight="700"
        fill={color}
        stroke="none"
        style={{ fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }}
      >
        आधार
      </text>
    </svg>
  );
}
