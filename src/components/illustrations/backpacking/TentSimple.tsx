import React from 'react';

interface BackpackingProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Tent Simple - A-frame tent with guy ropes
 * Brand Manual Page 36
 */
export const TentSimple: React.FC<BackpackingProps> = ({
  size = 100,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.7}
    viewBox="0 0 120 85"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes tent-settle {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(1.02); }
          }
          .tent-body { animation: tent-settle 3s ease-in-out infinite; transform-origin: 60px 75px; }
        `}
      </style>
    )}

    <g className={animated ? 'tent-body' : ''}>
      {/* Main tent body */}
      <polygon points="60,10 110,75 10,75" fill="#00AA77" />

      {/* Tent opening */}
      <polygon points="60,30 80,75 40,75" fill="#2b2b2a" opacity="0.3" />

      {/* Door flap effect */}
      <path
        d="M60,30 Q55,50 45,75 L40,75 L60,30"
        fill="#00AA77"
        opacity="0.8"
      />

      {/* Tent ridge line */}
      <line x1="60" y1="10" x2="60" y2="30" stroke="#00AA77" strokeWidth="3" />

      {/* Guy ropes */}
      <line x1="60" y1="10" x2="30" y2="5" stroke="#2b2b2a" strokeWidth="1.5" />
      <line x1="60" y1="10" x2="90" y2="5" stroke="#2b2b2a" strokeWidth="1.5" />

      {/* Stakes */}
      <line x1="30" y1="5" x2="28" y2="10" stroke="#2b2b2a" strokeWidth="2" />
      <line x1="90" y1="5" x2="92" y2="10" stroke="#2b2b2a" strokeWidth="2" />

      {/* Side guy ropes */}
      <line x1="35" y1="42" x2="5" y2="60" stroke="#2b2b2a" strokeWidth="1.5" />
      <line x1="85" y1="42" x2="115" y2="60" stroke="#2b2b2a" strokeWidth="1.5" />

      {/* Side stakes */}
      <line x1="5" y1="60" x2="3" y2="65" stroke="#2b2b2a" strokeWidth="2" />
      <line x1="115" y1="60" x2="117" y2="65" stroke="#2b2b2a" strokeWidth="2" />
    </g>

    {/* Ground line */}
    <line x1="0" y1="75" x2="120" y2="75" stroke="#2b2b2a" strokeWidth="2" />
  </svg>
);

export default TentSimple;
