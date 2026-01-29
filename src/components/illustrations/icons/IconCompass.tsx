import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Compass - Round compass with thick border
 * Brand Manual Page 38
 */
export const IconCompass: React.FC<IconProps> = ({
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
          @keyframes needle-spin {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(15deg); }
            75% { transform: rotate(-15deg); }
          }
          .compass-needle { animation: needle-spin 3s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g stroke="#FF0066" strokeWidth="3.5" fill="none">
      {/* Outer circle */}
      <circle cx="30" cy="30" r="24" />

      {/* Inner circle */}
      <circle cx="30" cy="30" r="18" strokeWidth="2" />

      {/* Direction marks */}
      <line x1="30" y1="6" x2="30" y2="10" strokeLinecap="round" />
      <line x1="30" y1="50" x2="30" y2="54" strokeLinecap="round" />
      <line x1="6" y1="30" x2="10" y2="30" strokeLinecap="round" />
      <line x1="50" y1="30" x2="54" y2="30" strokeLinecap="round" />
    </g>

    {/* Compass needle */}
    <g className={animated ? 'compass-needle' : ''}>
      {/* North pointer - filled */}
      <polygon points="30,14 26,30 30,26 34,30" fill="#FF0066" />
      {/* South pointer - outline */}
      <polygon points="30,46 26,30 30,34 34,30" fill="none" stroke="#FF0066" strokeWidth="2" />
    </g>

    {/* Center dot */}
    <circle cx="30" cy="30" r="3" fill="#FF0066" />
  </svg>
);

export default IconCompass;
