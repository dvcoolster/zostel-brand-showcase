import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Wood Log - Log cross-section with thick border
 * Brand Manual Page 38
 */
export const IconWoodLog: React.FC<IconProps> = ({
  size = 60,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes log-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
          .icon-wood-log { animation: log-pulse 2s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-wood-log' : ''} stroke="#f15824" strokeWidth="3.5" fill="none">
      {/* Outer ring - bark */}
      <circle cx="30" cy="30" r="22" />

      {/* Inner rings - growth rings */}
      <circle cx="30" cy="30" r="16" strokeWidth="2" />
      <circle cx="30" cy="30" r="10" strokeWidth="2" />
      <circle cx="30" cy="30" r="5" strokeWidth="2" />

      {/* Center dot */}
      <circle cx="30" cy="30" r="2" fill="#f15824" />

      {/* Crack lines */}
      <path d="M30,8 Q32,15 30,20" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,52 Q28,45 30,40" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

export default IconWoodLog;
