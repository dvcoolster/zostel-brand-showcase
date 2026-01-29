import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Concentric Tree - Cyan concentric semicircles (rainbow/arch style)
 * Brand Manual Page 32
 */
export const ConcentricTree: React.FC<TreeProps> = ({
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
          @keyframes arc-pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.02); opacity: 0.9; }
          }
          .arc-1 { animation: arc-pulse 2s ease-in-out infinite; transform-origin: 50px 85px; }
          .arc-2 { animation: arc-pulse 2s ease-in-out 0.2s infinite; transform-origin: 50px 85px; }
          .arc-3 { animation: arc-pulse 2s ease-in-out 0.4s infinite; transform-origin: 50px 85px; }
          .arc-4 { animation: arc-pulse 2s ease-in-out 0.6s infinite; transform-origin: 50px 85px; }
          .arc-5 { animation: arc-pulse 2s ease-in-out 0.8s infinite; transform-origin: 50px 85px; }
        `}
      </style>
    )}
    {/* Trunk */}
    <rect x="47" y="85" width="6" height="15" fill="#2b2b2a" />

    {/* Concentric semicircles - rainbow/arch style */}
    <g>
      {/* Outermost arc */}
      <path
        className={animated ? 'arc-1' : ''}
        d="M10,85 A40,40 0 0,1 90,85"
        fill="none"
        stroke="#33CCCC"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Second arc */}
      <path
        className={animated ? 'arc-2' : ''}
        d="M18,85 A32,32 0 0,1 82,85"
        fill="none"
        stroke="#33CCCC"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Third arc */}
      <path
        className={animated ? 'arc-3' : ''}
        d="M26,85 A24,24 0 0,1 74,85"
        fill="none"
        stroke="#33CCCC"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Fourth arc */}
      <path
        className={animated ? 'arc-4' : ''}
        d="M34,85 A16,16 0 0,1 66,85"
        fill="none"
        stroke="#33CCCC"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Innermost arc */}
      <path
        className={animated ? 'arc-5' : ''}
        d="M42,85 A8,8 0 0,1 58,85"
        fill="none"
        stroke="#33CCCC"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export default ConcentricTree;
