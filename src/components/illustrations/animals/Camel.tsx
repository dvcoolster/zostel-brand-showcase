import React from 'react';

interface AnimalProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Camel - Walking camel with saddle blanket
 * Brand Manual Page 33
 */
export const Camel: React.FC<AnimalProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.85}
    viewBox="0 0 140 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes camel-walk {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(3px); }
          }
          @keyframes leg-move {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(10deg); }
            75% { transform: rotate(-10deg); }
          }
          .camel-body { animation: camel-walk 2s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'camel-body' : ''}>
      {/* Neck and head */}
      <path
        d="M35,50 Q30,30 25,20 Q22,15 18,18 Q15,22 18,25"
        stroke="#FFAA00"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Head detail */}
      <ellipse cx="18" cy="22" rx="8" ry="5" fill="#FFAA00" />

      {/* Eye */}
      <circle cx="14" cy="20" r="2" fill="#2b2b2a" />

      {/* Ear */}
      <ellipse cx="22" cy="15" rx="3" ry="5" fill="#FFAA00" />

      {/* Body with humps */}
      <path
        d="M40,50
           Q50,30 60,35
           Q70,40 75,30
           Q80,20 90,25
           Q100,30 105,45
           Q110,55 105,65
           L40,65
           Q35,55 40,50"
        fill="#FFAA00"
      />

      {/* Saddle blanket - pink */}
      <path
        d="M55,35 Q65,30 75,35 Q85,32 95,38 L95,50 Q85,48 75,50 Q65,48 55,50 Z"
        fill="#FF0066"
      />

      {/* Saddle blanket decoration */}
      <line x1="60" y1="38" x2="60" y2="48" stroke="#FFAA00" strokeWidth="2" />
      <line x1="70" y1="36" x2="70" y2="48" stroke="#FFAA00" strokeWidth="2" />
      <line x1="80" y1="36" x2="80" y2="48" stroke="#FFAA00" strokeWidth="2" />
      <line x1="90" y1="38" x2="90" y2="48" stroke="#FFAA00" strokeWidth="2" />

      {/* Front legs */}
      <rect x="45" y="62" width="8" height="35" rx="3" fill="#FFAA00" />
      <rect x="58" y="62" width="8" height="35" rx="3" fill="#FFAA00" />

      {/* Back legs */}
      <rect x="85" y="62" width="8" height="35" rx="3" fill="#FFAA00" />
      <rect x="98" y="62" width="8" height="35" rx="3" fill="#FFAA00" />

      {/* Hooves */}
      <rect x="44" y="95" width="10" height="5" rx="2" fill="#2b2b2a" />
      <rect x="57" y="95" width="10" height="5" rx="2" fill="#2b2b2a" />
      <rect x="84" y="95" width="10" height="5" rx="2" fill="#2b2b2a" />
      <rect x="97" y="95" width="10" height="5" rx="2" fill="#2b2b2a" />

      {/* Tail */}
      <path
        d="M110,60 Q120,65 122,75 Q123,82 120,88"
        stroke="#FFAA00"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="120" cy="90" rx="4" ry="6" fill="#FFAA00" />
    </g>
  </svg>
);

export default Camel;
