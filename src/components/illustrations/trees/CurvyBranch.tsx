import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Curvy Branch Tree - Bare tree with wavy S-curved branches on lime circle
 * Brand Manual Page 32
 */
export const CurvyBranch: React.FC<TreeProps> = ({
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
          @keyframes branch-sway {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(1.02); }
          }
          .curvy-branches { animation: branch-sway 4s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}
    {/* Lime circle background */}
    <circle cx="50" cy="45" r="40" fill="#99DD00" />

    {/* Wavy S-curved branches */}
    <g className={animated ? 'curvy-branches' : ''}>
      {/* Main trunk */}
      <path
        d="M50,90 Q50,70 50,50"
        stroke="#2b2b2a"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left S-curved branches */}
      <path
        d="M50,65 Q35,60 25,45 Q20,35 30,25"
        stroke="#2b2b2a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,55 Q40,50 35,40 Q32,30 40,20"
        stroke="#2b2b2a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,50 Q45,45 42,35"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right S-curved branches */}
      <path
        d="M50,65 Q65,60 75,45 Q80,35 70,25"
        stroke="#2b2b2a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,55 Q60,50 65,40 Q68,30 60,20"
        stroke="#2b2b2a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,50 Q55,45 58,35"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top branches */}
      <path
        d="M50,50 Q48,35 45,20"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,50 Q52,35 55,20"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  </svg>
);

export default CurvyBranch;
