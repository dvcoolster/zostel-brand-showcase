import React from 'react';

interface CelestialProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Moon Dotted - Concentric dotted circles
 * Brand Manual Page 32
 */
export const MoonDotted: React.FC<CelestialProps> = ({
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
          @keyframes moon-glow {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          @keyframes dots-twinkle {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 0.4; }
          }
          .moon-body { animation: moon-glow 3s ease-in-out infinite; }
          .moon-dots circle:nth-child(odd) { animation: dots-twinkle 2s ease-in-out infinite; }
          .moon-dots circle:nth-child(even) { animation: dots-twinkle 2s ease-in-out 1s infinite; }
        `}
      </style>
    )}

    {/* Moon crescent base */}
    <g className={animated ? 'moon-body' : ''}>
      {/* Main moon circle */}
      <circle cx="50" cy="50" r="35" fill="#E8E8E8" />

      {/* Shadow to create crescent effect */}
      <circle cx="62" cy="45" r="28" fill="#FFFFFF" />
    </g>

    {/* Concentric dotted circles around moon */}
    <g className={animated ? 'moon-dots' : ''} fill="#5A5A5A">
      {/* Inner ring of dots */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <circle
          key={`inner-${i}`}
          cx={50 + 42 * Math.cos((angle - 90) * Math.PI / 180)}
          cy={50 + 42 * Math.sin((angle - 90) * Math.PI / 180)}
          r="2"
          opacity="0.6"
        />
      ))}

      {/* Middle ring of dots */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <circle
          key={`middle-${i}`}
          cx={50 + 46 * Math.cos((angle - 90) * Math.PI / 180)}
          cy={50 + 46 * Math.sin((angle - 90) * Math.PI / 180)}
          r="1.5"
          opacity="0.5"
        />
      ))}

      {/* Outer ring of dots */}
      {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((angle, i) => (
        <circle
          key={`outer-${i}`}
          cx={50 + 48 * Math.cos((angle - 90) * Math.PI / 180)}
          cy={50 + 48 * Math.sin((angle - 90) * Math.PI / 180)}
          r="1"
          opacity="0.4"
        />
      ))}
    </g>

    {/* Moon surface details */}
    <g fill="#D0D0D0" opacity="0.5">
      <circle cx="40" cy="45" r="5" />
      <circle cx="35" cy="58" r="3" />
      <circle cx="48" cy="62" r="4" />
      <circle cx="42" cy="38" r="2" />
    </g>
  </svg>
);

export default MoonDotted;
