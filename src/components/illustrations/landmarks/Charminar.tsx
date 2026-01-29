import React from 'react';

interface LandmarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Charminar - Hyderabad's Charminar 4-tower monument
 * Brand Manual Page 37
 */
export const Charminar: React.FC<LandmarkProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 1.1}
    viewBox="0 0 120 135"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes tower-glow {
            0%, 100% { filter: drop-shadow(0 0 0 transparent); }
            50% { filter: drop-shadow(0 0 6px rgba(90, 90, 90, 0.3)); }
          }
          .charminar { animation: tower-glow 3s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'charminar' : ''} fill="#5A5A5A">
      {/* Four minarets (towers) */}
      {/* Tower 1 - Front Left */}
      <rect x="12" y="20" width="10" height="100" />
      <circle cx="17" cy="20" r="6" />
      <ellipse cx="17" cy="12" rx="3" ry="5" fill="#33CCCC" />

      {/* Tower 2 - Front Right */}
      <rect x="98" y="20" width="10" height="100" />
      <circle cx="103" cy="20" r="6" />
      <ellipse cx="103" cy="12" rx="3" ry="5" fill="#33CCCC" />

      {/* Tower 3 - Back Left (slightly shorter to show perspective) */}
      <rect x="25" y="25" width="8" height="90" opacity="0.7" />
      <circle cx="29" cy="25" r="5" opacity="0.7" />

      {/* Tower 4 - Back Right */}
      <rect x="87" y="25" width="8" height="90" opacity="0.7" />
      <circle cx="91" cy="25" r="5" opacity="0.7" />

      {/* Main structure connecting towers */}
      <rect x="22" y="40" width="76" height="80" />

      {/* Central dome */}
      <ellipse cx="60" cy="35" rx="20" ry="15" />
      <ellipse cx="60" cy="22" rx="3" ry="6" fill="#33CCCC" />

      {/* Main arch - front */}
      <path
        d="M40,120 L40,70 Q60,45 80,70 L80,120 Z"
        fill="#FFFFFF"
      />

      {/* Inner arch detail */}
      <path
        d="M45,120 L45,75 Q60,55 75,75 L75,120 Z"
        fill="#5A5A5A"
        opacity="0.3"
      />

      {/* Side arches */}
      <path
        d="M25,120 L25,85 Q33,70 40,85 L40,120 Z"
        fill="#FFFFFF"
        opacity="0.8"
      />
      <path
        d="M80,120 L80,85 Q88,70 95,85 L95,120 Z"
        fill="#FFFFFF"
        opacity="0.8"
      />

      {/* Upper level arches */}
      <path
        d="M35,60 L35,48 Q47,38 60,48 L60,60 Z"
        fill="#FFFFFF"
        opacity="0.6"
      />
      <path
        d="M60,60 L60,48 Q72,38 85,48 L85,60 Z"
        fill="#FFFFFF"
        opacity="0.6"
      />

      {/* Decorative balconies on towers */}
      <rect x="10" y="50" width="14" height="3" />
      <rect x="10" y="80" width="14" height="3" />
      <rect x="96" y="50" width="14" height="3" />
      <rect x="96" y="80" width="14" height="3" />

      {/* Clock face (Charminar has clocks) */}
      <circle cx="60" cy="55" r="8" fill="#FFFFFF" />
      <circle cx="60" cy="55" r="6" stroke="#5A5A5A" strokeWidth="1" fill="none" />
      <line x1="60" y1="55" x2="60" y2="50" stroke="#5A5A5A" strokeWidth="1.5" />
      <line x1="60" y1="55" x2="64" y2="55" stroke="#5A5A5A" strokeWidth="1.5" />
    </g>

    {/* Ground/platform */}
    <rect x="5" y="120" width="110" height="10" fill="#5A5A5A" opacity="0.5" />
    <line x1="0" y1="130" x2="120" y2="130" stroke="#5A5A5A" strokeWidth="2" />
  </svg>
);

export default Charminar;
