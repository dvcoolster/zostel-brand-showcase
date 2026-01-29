import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Campfire - Flames on crossed logs with thick border
 * Brand Manual Page 38
 */
export const IconCampfire: React.FC<IconProps> = ({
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
          @keyframes flame-flicker {
            0%, 100% { transform: scaleY(1) scaleX(1); }
            25% { transform: scaleY(1.1) scaleX(0.95); }
            50% { transform: scaleY(0.95) scaleX(1.05); }
            75% { transform: scaleY(1.05) scaleX(0.98); }
          }
          .campfire-flames { animation: flame-flicker 0.5s ease-in-out infinite; transform-origin: 30px 45px; }
        `}
      </style>
    )}

    {/* Crossed logs */}
    <g stroke="#8B4513" strokeWidth="4" strokeLinecap="round">
      <line x1="8" y1="55" x2="35" y2="42" />
      <line x1="52" y1="55" x2="25" y2="42" />
      <line x1="15" y1="48" x2="45" y2="48" />
    </g>

    {/* Flames */}
    <g className={animated ? 'campfire-flames' : ''} fill="#f15824">
      {/* Main flame */}
      <path d="M30,10 Q38,20 35,30 Q38,35 30,42 Q22,35 25,30 Q22,20 30,10" />

      {/* Left flame */}
      <path d="M20,25 Q25,30 23,36 Q28,40 22,45 Q16,40 19,36 Q17,30 20,25" fill="#FF6B00" />

      {/* Right flame */}
      <path d="M40,25 Q45,30 43,36 Q48,40 42,45 Q36,40 39,36 Q37,30 40,25" fill="#FF6B00" />

      {/* Inner flame highlight */}
      <path d="M30,18 Q34,25 32,32 Q34,36 30,40 Q26,36 28,32 Q26,25 30,18" fill="#FFAA00" />
    </g>

    {/* Sparks */}
    <g fill="#f15824">
      <circle cx="25" cy="8" r="1.5" opacity="0.7" />
      <circle cx="35" cy="5" r="1" opacity="0.6" />
      <circle cx="40" cy="12" r="1.5" opacity="0.5" />
      <circle cx="18" cy="15" r="1" opacity="0.6" />
    </g>
  </svg>
);

export default IconCampfire;
