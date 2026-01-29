import React from 'react';

interface PeopleProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Skier - Downhill skier on slopes
 * Brand Manual Page 36
 */
export const Skier: React.FC<PeopleProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes ski-motion {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(5px); }
          }
          @keyframes pole-swing {
            0%, 100% { transform: rotate(-10deg); }
            50% { transform: rotate(10deg); }
          }
          .skier-body { animation: ski-motion 0.8s ease-in-out infinite; }
          .pole-left { animation: pole-swing 0.8s ease-in-out infinite; transform-origin: 30px 50px; }
          .pole-right { animation: pole-swing 0.8s ease-in-out 0.4s infinite; transform-origin: 70px 50px; }
        `}
      </style>
    )}

    {/* Snow slope background */}
    <path
      d="M0,100 L120,70 L120,120 L0,120 Z"
      fill="#E8F4F8"
      opacity="0.5"
    />

    <g className={animated ? 'skier-body' : ''}>
      {/* Head with goggles */}
      <circle cx="50" cy="25" r="10" fill="#2b2b2a" />
      <rect x="42" y="22" width="16" height="6" rx="2" fill="#0066CC" />

      {/* Body - crouched skiing position */}
      <path
        d="M50,35 Q45,50 50,65"
        stroke="#2b2b2a"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Arms holding poles */}
      <path
        d="M48,45 L30,50"
        stroke="#2b2b2a"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M52,45 L70,50"
        stroke="#2b2b2a"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Ski poles */}
      <g className={animated ? 'pole-left' : ''}>
        <line x1="30" y1="50" x2="20" y2="95" stroke="#5A5A5A" strokeWidth="2" />
        <circle cx="20" cy="95" r="3" fill="#5A5A5A" />
      </g>
      <g className={animated ? 'pole-right' : ''}>
        <line x1="70" y1="50" x2="80" y2="95" stroke="#5A5A5A" strokeWidth="2" />
        <circle cx="80" cy="95" r="3" fill="#5A5A5A" />
      </g>

      {/* Legs bent in ski position */}
      <path
        d="M50,65 Q40,75 35,85"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,65 Q60,75 65,85"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ski boots */}
      <rect x="30" y="82" width="12" height="8" rx="2" fill="#2b2b2a" />
      <rect x="60" y="82" width="12" height="8" rx="2" fill="#2b2b2a" />

      {/* Skis - blue */}
      <rect x="15" y="88" width="45" height="5" rx="2" fill="#0066CC" transform="rotate(-5 15 88)" />
      <rect x="50" y="90" width="45" height="5" rx="2" fill="#0066CC" transform="rotate(-5 50 90)" />

      {/* Ski tips curved up */}
      <path
        d="M15,87 Q10,85 12,80"
        stroke="#0066CC"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,89 Q45,87 47,82"
        stroke="#0066CC"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </g>

    {/* Snow spray effect */}
    <g opacity="0.6">
      <circle cx="95" cy="95" r="3" fill="#FFFFFF" />
      <circle cx="100" cy="90" r="2" fill="#FFFFFF" />
      <circle cx="105" cy="93" r="2.5" fill="#FFFFFF" />
      <circle cx="98" cy="85" r="1.5" fill="#FFFFFF" />
    </g>
  </svg>
);

export default Skier;
