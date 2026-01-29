import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Pine Triangle Tree - Magenta triangle with diagonal chevron lines inside
 * Brand Manual Page 32
 */
export const PineTriangle: React.FC<TreeProps> = ({
  size = 100,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes pine-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.85; }
          }
          .pine-body { animation: pine-pulse 2s ease-in-out infinite; }
        `}
      </style>
    )}
    {/* Trunk */}
    <rect x="45" y="95" width="10" height="25" fill="#2b2b2a" />

    {/* Main magenta triangle */}
    <g className={animated ? 'pine-body' : ''}>
      <polygon points="50,5 90,95 10,95" fill="#FF0066" />

      {/* Diagonal chevron lines inside - creating pine branch pattern */}
      <line x1="50" y1="20" x2="30" y2="45" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="20" x2="70" y2="45" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      <line x1="50" y1="35" x2="25" y2="60" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="35" x2="75" y2="60" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      <line x1="50" y1="50" x2="20" y2="75" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="50" x2="80" y2="75" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      <line x1="50" y1="65" x2="18" y2="88" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="65" x2="82" y2="88" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      {/* Center line */}
      <line x1="50" y1="15" x2="50" y2="90" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

export default PineTriangle;
