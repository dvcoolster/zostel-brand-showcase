import React from 'react';

interface AnimalProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Elephant - Simplified elephant silhouette with decorative ear
 * Brand Manual Page 33
 */
export const Elephant: React.FC<AnimalProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.8}
    viewBox="0 0 150 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes elephant-walk {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
          @keyframes ear-flap {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(5deg); }
          }
          .elephant-body { animation: elephant-walk 2s ease-in-out infinite; }
          .elephant-ear { animation: ear-flap 1.5s ease-in-out infinite; transform-origin: 60px 35px; }
        `}
      </style>
    )}

    <g className={animated ? 'elephant-body' : ''}>
      {/* Main body - cream colored */}
      <ellipse cx="85" cy="65" rx="45" ry="35" fill="#F5F5DC" />

      {/* Head */}
      <circle cx="45" cy="50" r="30" fill="#F5F5DC" />

      {/* Decorative ear - pink */}
      <path
        className={animated ? 'elephant-ear' : ''}
        d="M30,30 Q10,25 15,50 Q20,70 35,65 Q50,60 45,45 Q40,35 30,30"
        fill="#FF0066"
      />

      {/* Inner ear detail */}
      <path
        className={animated ? 'elephant-ear' : ''}
        d="M28,38 Q18,35 20,50 Q22,60 32,58 Q40,55 38,48 Q36,42 28,38"
        fill="#F5F5DC"
        opacity="0.5"
      />

      {/* Trunk */}
      <path
        d="M25,55 Q15,60 10,75 Q8,85 15,95 Q20,100 25,95"
        stroke="#F5F5DC"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eye */}
      <circle cx="50" cy="45" r="4" fill="#2b2b2a" />

      {/* Tusk */}
      <path
        d="M35,70 Q30,80 35,88"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Legs */}
      <rect x="55" y="90" width="12" height="25" rx="4" fill="#F5F5DC" />
      <rect x="75" y="90" width="12" height="25" rx="4" fill="#F5F5DC" />
      <rect x="95" y="90" width="12" height="25" rx="4" fill="#F5F5DC" />
      <rect x="115" y="90" width="12" height="25" rx="4" fill="#F5F5DC" />

      {/* Tail */}
      <path
        d="M130,60 Q140,65 142,75 Q143,80 140,85"
        stroke="#F5F5DC"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="140" cy="87" r="4" fill="#F5F5DC" />
    </g>
  </svg>
);

export default Elephant;
