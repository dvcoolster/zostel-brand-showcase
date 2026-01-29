import React from 'react';

interface LandmarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * India Gate - Delhi's India Gate arch silhouette
 * Brand Manual Page 37
 */
export const IndiaGate: React.FC<LandmarkProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes monument-glow {
            0%, 100% { filter: drop-shadow(0 0 0 transparent); }
            50% { filter: drop-shadow(0 0 8px rgba(90, 90, 90, 0.3)); }
          }
          .india-gate { animation: monument-glow 3s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'india-gate' : ''} fill="#5A5A5A">
      {/* Main arch structure */}
      {/* Left pillar */}
      <rect x="15" y="30" width="20" height="85" />

      {/* Right pillar */}
      <rect x="85" y="30" width="20" height="85" />

      {/* Top horizontal beam */}
      <rect x="10" y="20" width="100" height="15" />

      {/* Top decorative element */}
      <rect x="25" y="10" width="70" height="12" />
      <rect x="40" y="2" width="40" height="10" />

      {/* Crown/dome element */}
      <rect x="52" y="-2" width="16" height="6" />

      {/* Inner pillars */}
      <rect x="35" y="40" width="8" height="75" />
      <rect x="77" y="40" width="8" height="75" />

      {/* Main arch cutout - using white to create arch effect */}
      <path
        d="M43,115 L43,60 Q60,35 77,60 L77,115 Z"
        fill="#FFFFFF"
      />

      {/* Inner arch detail */}
      <path
        d="M48,115 L48,65 Q60,45 72,65 L72,115 Z"
        fill="#5A5A5A"
        opacity="0.3"
      />

      {/* Decorative horizontal lines */}
      <rect x="15" y="45" width="20" height="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="85" y="45" width="20" height="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="15" y="70" width="20" height="3" fill="#FFFFFF" opacity="0.3" />
      <rect x="85" y="70" width="20" height="3" fill="#FFFFFF" opacity="0.3" />

      {/* Flame at top */}
      <ellipse cx="60" cy="8" rx="4" ry="6" fill="#f15824" />
    </g>

    {/* Ground line */}
    <line x1="5" y1="115" x2="115" y2="115" stroke="#5A5A5A" strokeWidth="2" />
  </svg>
);

export default IndiaGate;
