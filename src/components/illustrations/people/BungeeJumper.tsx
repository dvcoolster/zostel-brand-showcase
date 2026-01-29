import React from 'react';

interface PeopleProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Bungee Jumper - Figure with arms spread mid-jump
 * Brand Manual Page 36
 */
export const BungeeJumper: React.FC<PeopleProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 100 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes bungee-bounce {
            0%, 100% { transform: translateY(0) scaleY(1); }
            50% { transform: translateY(10px) scaleY(1.02); }
          }
          @keyframes cord-stretch {
            0%, 100% { d: path('M50,5 Q50,15 50,25'); }
            50% { d: path('M50,5 Q55,20 50,35'); }
          }
          @keyframes arms-wave {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(10deg); }
          }
          .jumper-body { animation: bungee-bounce 1.5s ease-in-out infinite; }
        `}
      </style>
    )}

    {/* Bungee cord attachment point */}
    <circle cx="50" cy="5" r="4" fill="#2b2b2a" />

    {/* Bungee cord */}
    <path
      d="M50,5 Q48,15 50,25 Q52,15 50,25"
      stroke="#2b2b2a"
      strokeWidth="2"
      fill="none"
    />

    <g className={animated ? 'jumper-body' : ''}>
      {/* Head */}
      <circle cx="50" cy="40" r="12" fill="#2b2b2a" />

      {/* Harness on chest */}
      <path
        d="M42,52 L50,28 L58,52"
        stroke="#f15824"
        strokeWidth="3"
        fill="none"
      />
      <line x1="42" y1="52" x2="58" y2="52" stroke="#f15824" strokeWidth="3" />

      {/* Body/torso */}
      <path
        d="M50,52 L50,85"
        stroke="#2b2b2a"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Arms spread wide - T-pose mid-jump */}
      <path
        d="M50,58 L20,45"
        stroke="#2b2b2a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M50,58 L80,45"
        stroke="#2b2b2a"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Hands */}
      <circle cx="18" cy="43" r="5" fill="#2b2b2a" />
      <circle cx="82" cy="43" r="5" fill="#2b2b2a" />

      {/* Legs spread in dive position */}
      <path
        d="M50,85 L35,120"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M50,85 L65,120"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Feet */}
      <ellipse cx="33" cy="123" rx="6" ry="4" fill="#2b2b2a" transform="rotate(-20 33 123)" />
      <ellipse cx="67" cy="123" rx="6" ry="4" fill="#2b2b2a" transform="rotate(20 67 123)" />

      {/* Face expression - excited */}
      <circle cx="46" cy="38" r="2" fill="#FFFFFF" />
      <circle cx="54" cy="38" r="2" fill="#FFFFFF" />
      <path
        d="M45,45 Q50,50 55,45"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  </svg>
);

export default BungeeJumper;
