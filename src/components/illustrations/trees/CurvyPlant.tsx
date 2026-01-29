import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Curvy Plant - Lime circle with curly spiral vine
 * Brand Manual Page 32
 */
export const CurvyPlant: React.FC<TreeProps> = ({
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
          @keyframes vine-grow {
            0%, 100% { stroke-dashoffset: 0; }
            50% { stroke-dashoffset: 10; }
          }
          .curly-vine {
            stroke-dasharray: 200;
            animation: vine-grow 4s ease-in-out infinite;
          }
        `}
      </style>
    )}
    {/* Lime circle background */}
    <circle cx="50" cy="45" r="40" fill="#CCFF00" />

    {/* Trunk */}
    <rect x="47" y="75" width="6" height="25" fill="#2b2b2a" />

    {/* Curly spiral vine */}
    <g className={animated ? 'curly-vine' : ''}>
      {/* Main stem */}
      <path
        d="M50,80 Q50,60 50,40"
        stroke="#2b2b2a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Spiral curls on the left */}
      <path
        d="M50,70 Q35,68 30,60 Q25,50 35,45 Q45,40 40,30 Q35,20 25,22"
        stroke="#2b2b2a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Spiral curls on the right */}
      <path
        d="M50,65 Q65,63 70,55 Q75,45 65,40 Q55,35 60,25 Q65,15 75,18"
        stroke="#2b2b2a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Additional curly tendrils */}
      <path
        d="M30,60 Q22,55 20,45"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M70,55 Q78,50 80,40"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Small spiral ends */}
      <circle cx="25" cy="22" r="4" fill="none" stroke="#2b2b2a" strokeWidth="2" />
      <circle cx="75" cy="18" r="4" fill="none" stroke="#2b2b2a" strokeWidth="2" />
      <circle cx="20" cy="45" r="3" fill="none" stroke="#2b2b2a" strokeWidth="1.5" />
      <circle cx="80" cy="40" r="3" fill="none" stroke="#2b2b2a" strokeWidth="1.5" />
    </g>
  </svg>
);

export default CurvyPlant;
