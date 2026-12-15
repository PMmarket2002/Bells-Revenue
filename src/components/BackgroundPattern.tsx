import React, { useId } from 'react';

interface BackgroundPatternProps {
  variant: 'teal' | 'dark';
}

export const BackgroundPattern: React.FC<BackgroundPatternProps> = ({ variant }) => {
  const rawId = useId();
  const patternId = `bells-bg-pattern-${variant}-${rawId.replace(/:/g, '')}`;

  // Subtle, calm visibility so all headings and text over the pattern remain effortless to read
  const lightStroke = variant === 'teal' ? '#EEF8F8' : '#FFFFFF';
  const lightOpacity = variant === 'teal' ? 0.17 : 0.06;

  const accentStroke = variant === 'teal' ? '#1F6B6F' : '#57BBBD';
  const accentOpacity = variant === 'teal' ? 0.12 : 0.09;

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="288"
            height="256"
            patternUnits="userSpaceOnUse"
          >
            {/* 1. Connected 3-node network cluster */}
            <g
              transform="translate(22, 24) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <line x1="2.5" y1="7" x2="14.5" y2="2" />
              <line x1="18.5" y1="3.5" x2="24" y2="12" />
              <circle cx="0" cy="8" r="2.6" />
              <circle cx="17" cy="1.5" r="2.3" />
              <circle cx="25" cy="14" r="2.6" />
            </g>

            {/* 2. Subtle speech bubble outline */}
            <g
              transform="translate(88, 18) rotate(-9) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3,0 H14 A3,3 0 0,1 17,3 V9 A3,3 0 0,1 14,12 H6 L2,15 V12 H3 A3,3 0 0,1 0,9 V3 A3,3 0 0,1 3,0 Z" />
            </g>

            {/* 3. Small concentric target circle */}
            <g
              transform="translate(154, 34) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.25"
            >
              <circle cx="0" cy="0" r="7.5" />
              <circle cx="0" cy="0" r="3.8" />
              <circle
                cx="0"
                cy="0"
                r="1.3"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
            </g>

            {/* 4. Organic thin arc + trailing dot */}
            <g
              transform="translate(212, 20) rotate(14) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="M0,12 A11,11 0 0,1 17,3" />
              <circle
                cx="21"
                cy="7"
                r="1.5"
                fill={accentStroke}
                fillOpacity={accentOpacity}
                stroke="none"
              />
            </g>

            {/* 5. Small hollow circle + tiny offset dot */}
            <g
              transform="translate(264, 42) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
            >
              <circle cx="0" cy="0" r="5.2" />
              <circle
                cx="9"
                cy="-5"
                r="1.5"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
            </g>

            {/* 6. Discrete progress arrow */}
            <g
              transform="translate(48, 76) rotate(8) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M0,11 L11,1" />
              <path d="M5,1 H11 V7" />
            </g>

            {/* 7. Rounded geometric node outline */}
            <g
              transform="translate(116, 68) rotate(22) scale(1.2)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
            >
              <rect x="0" y="0" width="11" height="11" rx="3.5" />
            </g>

            {/* 8. Two connected dots / network link */}
            <g
              transform="translate(184, 82) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.25"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="17" y2="-2" strokeDasharray="2.5 2.5" />
              <circle cx="0" cy="7.5" r="2.5" />
              <circle cx="19.5" cy="-3.5" r="2" />
            </g>

            {/* 9. Minimalist mouse cursor outline */}
            <g
              transform="translate(246, 82) rotate(-10) scale(1.2)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1,1 L4,14 L7,9.5 L12.5,8.5 Z" />
            </g>

            {/* 10. Open semicircle arc */}
            <g
              transform="translate(22, 128) rotate(140) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="M0,0 A8.5,8.5 0 1,1 13,9" />
            </g>

            {/* 11. Tiny abstract 3-bar/line graph */}
            <g
              transform="translate(82, 120) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="0" y1="13" x2="15" y2="13" />
              <line x1="2.5" y1="13" x2="2.5" y2="8.5" />
              <line x1="7.5" y1="13" x2="7.5" y2="5" />
              <line x1="12.5" y1="13" x2="12.5" y2="1.5" />
            </g>

            {/* 12. Organic pill / rounded contour */}
            <g
              transform="translate(146, 134) rotate(-24) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
            >
              <rect x="0" y="0" width="16" height="8.5" rx="4.25" />
            </g>

            {/* 13. Curved 3-dot network arc */}
            <g
              transform="translate(208, 122) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.25"
              strokeLinecap="round"
            >
              <path d="M2,8 Q10,0 20,7" />
              <circle
                cx="0"
                cy="9"
                r="1.8"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
              <circle
                cx="10.5"
                cy="2.5"
                r="1.8"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
              <circle
                cx="22"
                cy="8"
                r="1.8"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
            </g>

            {/* 14. Small hollow circle + center dot */}
            <g
              transform="translate(266, 146) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.25"
            >
              <circle cx="0" cy="0" r="5.5" />
              <circle
                cx="0"
                cy="0"
                r="1.4"
                fill={accentStroke}
                fillOpacity={accentOpacity}
                stroke="none"
              />
            </g>

            {/* 15. Second subtle speech bubble outline */}
            <g
              transform="translate(44, 176) rotate(10) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3,0 H13 A3,3 0 0,1 16,3 V8 A3,3 0 0,1 13,11 H11 L13,14 L8.5,11 H3 A3,3 0 0,1 0,8 V3 A3,3 0 0,1 3,0 Z" />
            </g>

            {/* 16. Thin smooth S-arc */}
            <g
              transform="translate(110, 176) rotate(-8) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="M0,7 Q5,0 10,6 T20,5" />
            </g>

            {/* 17. Subtle directional arrow */}
            <g
              transform="translate(178, 188) rotate(-16) scale(1.2)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M0,5 H13" />
              <path d="M9,1 L13,5 L9,9" />
            </g>

            {/* 18. Offset double circle cluster */}
            <g
              transform="translate(240, 184) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.25"
            >
              <circle cx="0" cy="0" r="4.6" />
              <circle cx="8.5" cy="5.5" r="2.3" />
            </g>

            {/* 19. Staggered bottom network node link */}
            <g
              transform="translate(24, 224) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.25"
              strokeLinecap="round"
            >
              <line x1="2" y1="6" x2="14" y2="1" />
              <circle
                cx="0"
                cy="7"
                r="1.9"
                fill={lightStroke}
                fillOpacity={lightOpacity}
                stroke="none"
              />
              <circle cx="16" cy="0" r="2.5" />
            </g>

            {/* 20. Open crescent arc */}
            <g
              transform="translate(80, 224) rotate(18) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="M0,9 A9.5,9.5 0 0,1 15,3" />
            </g>

            {/* 21. Small rotated rounded square */}
            <g
              transform="translate(142, 226) rotate(-14) scale(1.18)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.25"
            >
              <rect x="0" y="0" width="9" height="9" rx="2.8" />
            </g>

            {/* 22. Connected 2-ring link */}
            <g
              transform="translate(202, 222) scale(1.18)"
              fill="none"
              stroke={accentStroke}
              strokeOpacity={accentOpacity}
              strokeWidth="1.25"
              strokeLinecap="round"
            >
              <line x1="3.5" y1="1.5" x2="15" y2="6.5" />
              <circle cx="0" cy="0" r="3.3" />
              <circle cx="17.5" cy="7.5" r="2.3" />
            </g>

            {/* 23. Small upward-right node arrow */}
            <g
              transform="translate(256, 226) rotate(-6) scale(1.15)"
              fill="none"
              stroke={lightStroke}
              strokeOpacity={lightOpacity}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M0,9 L9,2" />
              <path d="M4,2 H9 V7" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};
