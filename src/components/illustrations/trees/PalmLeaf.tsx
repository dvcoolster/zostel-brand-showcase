import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Palm Leaf Tree - Teal vertical lines fanning upward from stem
 * Brand Manual Page 32
 */
export const PalmLeaf: React.FC<TreeProps> = ({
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
          @keyframes palm-sway {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(3deg); }
            75% { transform: rotate(-3deg); }
          }
          .palm-leaves { animation: palm-sway 3s ease-in-out infinite; transform-origin: 50px 100px; }
        `}
      </style>
    )}
    {/* Trunk */}
    <rect x="47" y="85" width="6" height="35" fill="#2b2b2a" />

    {/* Palm fronds fanning upward */}
    <g className={animated ? 'palm-leaves' : ''}>
      {/* Center frond */}
      <line x1="50" y1="85" x2="50" y2="15" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />

      {/* Left fronds */}
      <line x1="50" y1="85" x2="25" y2="20" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="15" y2="35" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="10" y2="55" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="35" y2="25" stroke="#33CCCC" strokeWidth="2.5" strokeLinecap="round" />

      {/* Right fronds */}
      <line x1="50" y1="85" x2="75" y2="20" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="85" y2="35" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="90" y2="55" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="65" y2="25" stroke="#33CCCC" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);

export default PalmLeaf;
