import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Tent - Tent with crossed poles with thick border
 * Brand Manual Page 38
 */
export const IconTent: React.FC<IconProps> = ({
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
          @keyframes tent-settle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-2px); }
          }
          .icon-tent { animation: tent-settle 2s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-tent' : ''} stroke="#0066CC" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Tent body */}
      <polygon points="30,8 52,50 8,50" />

      {/* Tent opening */}
      <path d="M22,50 L30,28 L38,50" />

      {/* Crossed poles at top */}
      <line x1="25" y1="5" x2="35" y2="12" />
      <line x1="35" y1="5" x2="25" y2="12" />

      {/* Guy ropes */}
      <line x1="30" y1="8" x2="18" y2="3" strokeWidth="2" />
      <line x1="30" y1="8" x2="42" y2="3" strokeWidth="2" />
    </g>
  </svg>
);

export default IconTent;
