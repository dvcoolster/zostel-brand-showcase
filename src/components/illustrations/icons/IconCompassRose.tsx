import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Compass Rose - Cross with arrows (N/E/S/W) with thick border
 * Brand Manual Page 38
 */
export const IconCompassRose: React.FC<IconProps> = ({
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
          @keyframes compass-wobble {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(5deg); }
            75% { transform: rotate(-5deg); }
          }
          .icon-compass-rose { animation: compass-wobble 3s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-compass-rose' : ''} stroke="#5A5A5A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* North arrow */}
      <line x1="30" y1="30" x2="30" y2="8" />
      <polygon points="30,5 25,15 35,15" fill="#5A5A5A" />

      {/* South arrow */}
      <line x1="30" y1="30" x2="30" y2="52" />
      <polygon points="30,55 25,45 35,45" fill="none" />

      {/* East arrow */}
      <line x1="30" y1="30" x2="52" y2="30" />
      <polygon points="55,30 45,25 45,35" fill="none" />

      {/* West arrow */}
      <line x1="30" y1="30" x2="8" y2="30" />
      <polygon points="5,30 15,25 15,35" fill="none" />

      {/* Diagonal lines */}
      <line x1="30" y1="30" x2="45" y2="15" strokeWidth="2" />
      <line x1="30" y1="30" x2="15" y2="15" strokeWidth="2" />
      <line x1="30" y1="30" x2="45" y2="45" strokeWidth="2" />
      <line x1="30" y1="30" x2="15" y2="45" strokeWidth="2" />

      {/* Center circle */}
      <circle cx="30" cy="30" r="4" fill="#5A5A5A" />
    </g>

    {/* Direction labels */}
    <text x="30" y="6" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#5A5A5A">N</text>
  </svg>
);

export default IconCompassRose;
