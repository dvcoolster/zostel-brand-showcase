import React from 'react';

interface BackpackingProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Trail Path - Diagonal dotted hiking trail
 * Brand Manual Page 36
 */
export const TrailPath: React.FC<BackpackingProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.75}
    viewBox="0 0 160 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes trail-walk {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: -40; }
          }
          .trail-dots { animation: trail-walk 2s linear infinite; }
        `}
      </style>
    )}

    {/* Background terrain hints */}
    <ellipse cx="30" cy="100" rx="25" ry="15" fill="#99DD00" opacity="0.3" />
    <ellipse cx="130" cy="30" rx="20" ry="12" fill="#99DD00" opacity="0.3" />

    {/* Main trail path - dotted line */}
    <path
      className={animated ? 'trail-dots' : ''}
      d="M10,110 Q40,90 60,70 Q80,50 100,45 Q120,40 150,20"
      stroke="#00AA77"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray="8 12"
      fill="none"
    />

    {/* Trail markers/footprints */}
    <g fill="#00AA77" opacity="0.6">
      {/* Footprint 1 */}
      <ellipse cx="25" cy="98" rx="4" ry="6" transform="rotate(-30 25 98)" />
      <ellipse cx="32" cy="95" rx="4" ry="6" transform="rotate(-30 32 95)" />

      {/* Footprint 2 */}
      <ellipse cx="55" cy="72" rx="4" ry="6" transform="rotate(-20 55 72)" />
      <ellipse cx="62" cy="68" rx="4" ry="6" transform="rotate(-20 62 68)" />

      {/* Footprint 3 */}
      <ellipse cx="95" cy="48" rx="4" ry="6" transform="rotate(-10 95 48)" />
      <ellipse cx="102" cy="45" rx="4" ry="6" transform="rotate(-10 102 45)" />

      {/* Footprint 4 */}
      <ellipse cx="135" cy="28" rx="4" ry="6" transform="rotate(-15 135 28)" />
      <ellipse cx="142" cy="24" rx="4" ry="6" transform="rotate(-15 142 24)" />
    </g>

    {/* Small trees along trail */}
    <polygon points="15,90 20,80 25,90" fill="#00AA77" />
    <rect x="18" y="90" width="4" height="8" fill="#8B4513" />

    <polygon points="70,55 75,45 80,55" fill="#00AA77" />
    <rect x="73" y="55" width="4" height="6" fill="#8B4513" />

    <polygon points="125,35 130,25 135,35" fill="#00AA77" />
    <rect x="128" y="35" width="4" height="6" fill="#8B4513" />

    {/* Trail sign */}
    <rect x="140" y="12" width="15" height="10" fill="#FFAA00" />
    <rect x="145" y="22" width="5" height="15" fill="#8B4513" />
    <text x="147" y="20" textAnchor="middle" fontSize="6" fill="#2b2b2a">→</text>
  </svg>
);

export default TrailPath;
