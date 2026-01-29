import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Menorah Tree - Teal vertical stem with V-shaped branching
 * Brand Manual Page 32
 */
export const MenorahTree: React.FC<TreeProps> = ({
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
          @keyframes branch-extend {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(1.03); }
          }
          .menorah-branches { animation: branch-extend 3s ease-in-out infinite; transform-origin: 50px 100px; }
        `}
      </style>
    )}
    {/* Trunk base */}
    <rect x="47" y="95" width="6" height="25" fill="#2b2b2a" />

    {/* V-shaped branching structure */}
    <g className={animated ? 'menorah-branches' : ''}>
      {/* Central stem */}
      <line x1="50" y1="95" x2="50" y2="15" stroke="#33CCCC" strokeWidth="4" strokeLinecap="round" />

      {/* Level 1 branches - bottom V */}
      <line x1="50" y1="85" x2="25" y2="65" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="85" x2="75" y2="65" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />

      {/* Vertical extensions from level 1 */}
      <line x1="25" y1="65" x2="25" y2="35" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="75" y1="65" x2="75" y2="35" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />

      {/* Level 2 branches - middle V */}
      <line x1="50" y1="65" x2="35" y2="50" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="65" x2="65" y2="50" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />

      {/* Vertical extensions from level 2 */}
      <line x1="35" y1="50" x2="35" y2="25" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />
      <line x1="65" y1="50" x2="65" y2="25" stroke="#33CCCC" strokeWidth="3" strokeLinecap="round" />

      {/* Tips/endpoints - small circles */}
      <circle cx="50" cy="15" r="4" fill="#33CCCC" />
      <circle cx="25" cy="35" r="3" fill="#33CCCC" />
      <circle cx="75" cy="35" r="3" fill="#33CCCC" />
      <circle cx="35" cy="25" r="3" fill="#33CCCC" />
      <circle cx="65" cy="25" r="3" fill="#33CCCC" />
    </g>
  </svg>
);

export default MenorahTree;
