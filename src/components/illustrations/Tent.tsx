import React from 'react';

interface TentProps {
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  accentColor?: string;
}

/**
 * Camping Tent Illustration
 * Simple geometric tent for backpacking/camping theme
 */
export const Tent: React.FC<TentProps> = ({
  size = 100,
  className = '',
  animated = false,
  color = '#f15824',      // Zostel orange
  accentColor = '#2b2b2a', // Zostel grey
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes tent-appear {
            from { transform: scaleY(0); opacity: 0; }
            to { transform: scaleY(1); opacity: 1; }
          }
          .tent-body { animation: tent-appear 0.6s ease-out forwards; transform-origin: bottom; }
        `}
      </style>
    )}

    {/* Tent body */}
    <g className={animated ? 'tent-body' : ''}>
      {/* Main tent shape */}
      <polygon points="50,10 90,70 10,70" fill={color} />

      {/* Door opening */}
      <polygon points="50,35 65,70 35,70" fill={accentColor} opacity="0.8" />

      {/* Tent details - lines */}
      <line x1="50" y1="10" x2="50" y2="35" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />
      <line x1="50" y1="10" x2="25" y2="70" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
      <line x1="50" y1="10" x2="75" y2="70" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
    </g>

    {/* Ground line */}
    <line x1="5" y1="70" x2="95" y2="70" stroke={accentColor} strokeWidth="2" />

    {/* Tent poles */}
    <line x1="50" y1="5" x2="50" y2="10" stroke={accentColor} strokeWidth="2" />
  </svg>
);

/**
 * Teepee / Traditional tent shape
 */
export const Teepee: React.FC<TentProps> = ({
  size = 100,
  className = '',
  animated = false,
  color = '#FFCC77',
  accentColor = '#FF5500',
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
          @keyframes teepee-appear {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .teepee-body { animation: teepee-appear 0.5s ease-out forwards; }
        `}
      </style>
    )}

    <g className={animated ? 'teepee-body' : ''}>
      {/* Main shape */}
      <polygon points="50,5 85,90 15,90" fill={color} />

      {/* Decorative stripes */}
      <polygon points="50,25 65,55 35,55" fill={accentColor} opacity="0.3" />
      <line x1="30" y1="70" x2="70" y2="70" stroke={accentColor} strokeWidth="2" opacity="0.5" />

      {/* Door */}
      <path d="M50,90 L50,60 Q55,55 60,60 L60,90" fill={accentColor} opacity="0.6" />

      {/* Poles at top */}
      <line x1="45" y1="5" x2="40" y2="0" stroke={accentColor} strokeWidth="2" />
      <line x1="50" y1="5" x2="50" y2="0" stroke={accentColor} strokeWidth="2" />
      <line x1="55" y1="5" x2="60" y2="0" stroke={accentColor} strokeWidth="2" />
    </g>
  </svg>
);

export default Tent;
