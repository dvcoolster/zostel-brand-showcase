import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Horizontal Line Tree - Yellow circle with horizontal branching lines
 * Brand Manual Page 32
 */
export const HorizontalLineTree: React.FC<TreeProps> = ({
  size = 100,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes branch-grow {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(1.05); }
          }
          .h-branches { animation: branch-grow 3s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}
    {/* Yellow circle background */}
    <circle cx="50" cy="45" r="40" fill="#FFAA00" />

    {/* Trunk */}
    <rect x="47" y="75" width="6" height="25" fill="#2b2b2a" />

    {/* Horizontal branching lines */}
    <g className={animated ? 'h-branches' : ''}>
      {/* Main vertical trunk line */}
      <line x1="50" y1="75" x2="50" y2="15" stroke="#2b2b2a" strokeWidth="3" strokeLinecap="round" />

      {/* Horizontal branches - top to bottom */}
      <line x1="35" y1="20" x2="65" y2="20" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="25" y1="30" x2="75" y2="30" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="40" x2="80" y2="40" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="50" x2="82" y2="50" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="60" x2="78" y2="60" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="28" y1="70" x2="72" y2="70" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      {/* Secondary shorter branches */}
      <line x1="40" y1="25" x2="60" y2="25" stroke="#2b2b2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="35" x2="70" y2="35" stroke="#2b2b2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="25" y1="45" x2="75" y2="45" stroke="#2b2b2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="27" y1="55" x2="73" y2="55" stroke="#2b2b2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="32" y1="65" x2="68" y2="65" stroke="#2b2b2a" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  </svg>
);

export default HorizontalLineTree;
