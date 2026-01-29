import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Binoculars - Binoculars outline with thick border
 * Brand Manual Page 38
 */
export const IconBinoculars: React.FC<IconProps> = ({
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
          @keyframes binocular-focus {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.03); }
          }
          .icon-binoculars { animation: binocular-focus 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-binoculars' : ''} stroke="#9955CC" strokeWidth="3.5" fill="none">
      {/* Left barrel */}
      <rect x="8" y="15" width="16" height="30" rx="4" />
      <circle cx="16" cy="40" r="6" />
      <line x1="16" y1="15" x2="16" y2="8" strokeLinecap="round" />

      {/* Right barrel */}
      <rect x="36" y="15" width="16" height="30" rx="4" />
      <circle cx="44" cy="40" r="6" />
      <line x1="44" y1="15" x2="44" y2="8" strokeLinecap="round" />

      {/* Bridge connecting barrels */}
      <path d="M24,22 Q30,18 36,22" strokeLinecap="round" />

      {/* Focus wheel */}
      <ellipse cx="30" cy="20" rx="4" ry="3" />
    </g>
  </svg>
);

export default IconBinoculars;
