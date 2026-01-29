import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Arrow - Direction arrow with thick border
 * Brand Manual Page 38
 */
export const IconArrow: React.FC<IconProps> = ({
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
          @keyframes arrow-pulse {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(3px); }
          }
          .icon-arrow { animation: arrow-pulse 1s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-arrow' : ''} stroke="#00AA77" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Arrow shaft */}
      <line x1="8" y1="30" x2="45" y2="30" />

      {/* Arrow head */}
      <polyline points="35,18 50,30 35,42" />

      {/* Feather/fletching details */}
      <line x1="8" y1="30" x2="15" y2="22" strokeWidth="3" />
      <line x1="8" y1="30" x2="15" y2="38" strokeWidth="3" />
      <line x1="12" y1="30" x2="18" y2="24" strokeWidth="2.5" />
      <line x1="12" y1="30" x2="18" y2="36" strokeWidth="2.5" />
    </g>
  </svg>
);

export default IconArrow;
