import React from 'react';

interface AnimalProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Birds - Two doves facing each other
 * Brand Manual Page 33
 */
export const Birds: React.FC<AnimalProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.6}
    viewBox="0 0 150 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes bird-bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
          @keyframes wing-flap {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-10deg); }
          }
          .bird-left { animation: bird-bob 1.5s ease-in-out infinite; }
          .bird-right { animation: bird-bob 1.5s ease-in-out 0.3s infinite; }
        `}
      </style>
    )}

    {/* Left bird - facing right */}
    <g className={animated ? 'bird-left' : ''}>
      {/* Body */}
      <ellipse cx="40" cy="50" rx="25" ry="18" fill="#33CCCC" />

      {/* Head */}
      <circle cx="60" cy="40" r="12" fill="#33CCCC" />

      {/* Beak */}
      <polygon points="72,40 80,42 72,45" fill="#FFAA00" />

      {/* Eye */}
      <circle cx="64" cy="38" r="3" fill="#2b2b2a" />
      <circle cx="65" cy="37" r="1" fill="#FFFFFF" />

      {/* Wing */}
      <path
        d="M30,45 Q20,35 25,50 Q30,60 45,55"
        fill="#2b2b2a"
        opacity="0.3"
      />

      {/* Tail */}
      <path
        d="M15,50 Q5,45 8,55 Q10,65 20,58"
        fill="#33CCCC"
      />

      {/* Feet */}
      <line x1="35" y1="65" x2="32" y2="78" stroke="#FFAA00" strokeWidth="2" />
      <line x1="32" y1="78" x2="28" y2="82" stroke="#FFAA00" strokeWidth="2" />
      <line x1="32" y1="78" x2="36" y2="82" stroke="#FFAA00" strokeWidth="2" />

      <line x1="45" y1="65" x2="48" y2="78" stroke="#FFAA00" strokeWidth="2" />
      <line x1="48" y1="78" x2="44" y2="82" stroke="#FFAA00" strokeWidth="2" />
      <line x1="48" y1="78" x2="52" y2="82" stroke="#FFAA00" strokeWidth="2" />
    </g>

    {/* Right bird - facing left (mirrored) */}
    <g className={animated ? 'bird-right' : ''}>
      {/* Body */}
      <ellipse cx="110" cy="50" rx="25" ry="18" fill="#33CCCC" />

      {/* Head */}
      <circle cx="90" cy="40" r="12" fill="#33CCCC" />

      {/* Beak */}
      <polygon points="78,40 70,42 78,45" fill="#FFAA00" />

      {/* Eye */}
      <circle cx="86" cy="38" r="3" fill="#2b2b2a" />
      <circle cx="85" cy="37" r="1" fill="#FFFFFF" />

      {/* Wing */}
      <path
        d="M120,45 Q130,35 125,50 Q120,60 105,55"
        fill="#2b2b2a"
        opacity="0.3"
      />

      {/* Tail */}
      <path
        d="M135,50 Q145,45 142,55 Q140,65 130,58"
        fill="#33CCCC"
      />

      {/* Feet */}
      <line x1="105" y1="65" x2="102" y2="78" stroke="#FFAA00" strokeWidth="2" />
      <line x1="102" y1="78" x2="98" y2="82" stroke="#FFAA00" strokeWidth="2" />
      <line x1="102" y1="78" x2="106" y2="82" stroke="#FFAA00" strokeWidth="2" />

      <line x1="115" y1="65" x2="118" y2="78" stroke="#FFAA00" strokeWidth="2" />
      <line x1="118" y1="78" x2="114" y2="82" stroke="#FFAA00" strokeWidth="2" />
      <line x1="118" y1="78" x2="122" y2="82" stroke="#FFAA00" strokeWidth="2" />
    </g>
  </svg>
);

export default Birds;
