import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Connected Dots Tree - Pink circle with connected node/branch pattern
 * Brand Manual Page 32
 */
export const ConnectedDots: React.FC<TreeProps> = ({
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
          @keyframes node-pulse {
            0%, 100% { r: 4; }
            50% { r: 5; }
          }
          @keyframes line-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          .node-dot { animation: node-pulse 2s ease-in-out infinite; }
          .connect-line { animation: line-pulse 2s ease-in-out infinite; }
        `}
      </style>
    )}
    {/* Pink circle background */}
    <circle cx="50" cy="45" r="40" fill="#FF99CC" />

    {/* Trunk */}
    <rect x="47" y="75" width="6" height="25" fill="#2b2b2a" />

    {/* Connected lines */}
    <g className={animated ? 'connect-line' : ''} stroke="#2b2b2a" strokeWidth="2">
      {/* Main trunk line */}
      <line x1="50" y1="75" x2="50" y2="20" />

      {/* Branch connections */}
      <line x1="50" y1="65" x2="30" y2="55" />
      <line x1="50" y1="65" x2="70" y2="55" />

      <line x1="30" y1="55" x2="20" y2="40" />
      <line x1="30" y1="55" x2="35" y2="35" />

      <line x1="70" y1="55" x2="80" y2="40" />
      <line x1="70" y1="55" x2="65" y2="35" />

      <line x1="50" y1="45" x2="40" y2="30" />
      <line x1="50" y1="45" x2="60" y2="30" />

      <line x1="40" y1="30" x2="30" y2="20" />
      <line x1="60" y1="30" x2="70" y2="20" />

      <line x1="50" y1="30" x2="45" y2="15" />
      <line x1="50" y1="30" x2="55" y2="15" />
    </g>

    {/* Node dots */}
    <g fill="#2b2b2a">
      {/* Main trunk nodes */}
      <circle className={animated ? 'node-dot' : ''} cx="50" cy="75" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="50" cy="65" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="50" cy="45" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="50" cy="30" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="50" cy="20" r="4" />

      {/* Left branch nodes */}
      <circle className={animated ? 'node-dot' : ''} cx="30" cy="55" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="20" cy="40" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="35" cy="35" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="40" cy="30" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="30" cy="20" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="45" cy="15" r="3" />

      {/* Right branch nodes */}
      <circle className={animated ? 'node-dot' : ''} cx="70" cy="55" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="80" cy="40" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="65" cy="35" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="60" cy="30" r="4" />
      <circle className={animated ? 'node-dot' : ''} cx="70" cy="20" r="3" />
      <circle className={animated ? 'node-dot' : ''} cx="55" cy="15" r="3" />
    </g>
  </svg>
);

export default ConnectedDots;
