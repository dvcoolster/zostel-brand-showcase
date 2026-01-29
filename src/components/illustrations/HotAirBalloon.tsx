import React from 'react';

interface HotAirBalloonProps {
  size?: number;
  className?: string;
  animated?: boolean;
  colors?: string[];
}

/**
 * Hot Air Balloon Illustration
 * Geometric striped balloon with basket
 * Inspired by Zostel brand manual adventure elements
 */
export const HotAirBalloon: React.FC<HotAirBalloonProps> = ({
  size = 120,
  className = '',
  animated = false,
  colors = ['#f15824', '#FFAA00', '#FF5500', '#FFCC77'],
}) => (
  <svg
    width={size}
    height={size * 1.3}
    viewBox="0 0 100 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes balloon-float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-5px) rotate(1deg); }
            50% { transform: translateY(-8px) rotate(0deg); }
            75% { transform: translateY(-5px) rotate(-1deg); }
          }
          .balloon-body { animation: balloon-float 4s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'balloon-body' : ''}>
      {/* Balloon envelope - using clipPath for stripes */}
      <defs>
        <clipPath id="balloon-shape">
          <ellipse cx="50" cy="45" rx="40" ry="50" />
        </clipPath>
      </defs>

      {/* Background */}
      <ellipse cx="50" cy="45" rx="40" ry="50" fill={colors[0]} />

      {/* Stripes */}
      <g clipPath="url(#balloon-shape)">
        <rect x="10" y="0" width="20" height="95" fill={colors[1]} />
        <rect x="30" y="0" width="20" height="95" fill={colors[2]} />
        <rect x="50" y="0" width="20" height="95" fill={colors[3]} />
        <rect x="70" y="0" width="20" height="95" fill={colors[1]} />
      </g>

      {/* Balloon bottom */}
      <ellipse cx="50" cy="92" rx="12" ry="5" fill={colors[0]} opacity="0.8" />

      {/* Ropes */}
      <line x1="38" y1="92" x2="35" y2="110" stroke="#8B4513" strokeWidth="1.5" />
      <line x1="50" y1="97" x2="50" y2="110" stroke="#8B4513" strokeWidth="1.5" />
      <line x1="62" y1="92" x2="65" y2="110" stroke="#8B4513" strokeWidth="1.5" />

      {/* Basket */}
      <rect x="32" y="110" width="36" height="18" rx="2" fill="#8B4513" />
      <line x1="32" y1="115" x2="68" y2="115" stroke="#5D3A1A" strokeWidth="1" />
      <line x1="32" y1="120" x2="68" y2="120" stroke="#5D3A1A" strokeWidth="1" />

      {/* Highlight */}
      <ellipse cx="35" cy="35" rx="8" ry="15" fill="#FFFFFF" opacity="0.2" />
    </g>
  </svg>
);

/**
 * Flying Birds - Simple V-shaped birds
 */
export const Birds: React.FC<{
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  color?: string;
}> = ({
  width = 150,
  height = 60,
  className = '',
  animated = false,
  color = '#2b2b2a',
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 150 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes bird-fly {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-3px) translateX(5px); }
            50% { transform: translateY(0) translateX(10px); }
            75% { transform: translateY(3px) translateX(5px); }
          }
          .bird-1 { animation: bird-fly 2s ease-in-out infinite; }
          .bird-2 { animation: bird-fly 2s ease-in-out 0.3s infinite; }
          .bird-3 { animation: bird-fly 2s ease-in-out 0.6s infinite; }
          .bird-4 { animation: bird-fly 2s ease-in-out 0.9s infinite; }
        `}
      </style>
    )}

    {/* Bird shapes - simple V */}
    <path className={animated ? 'bird-1' : ''} d="M20,30 L30,20 L40,30" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path className={animated ? 'bird-2' : ''} d="M50,20 L60,10 L70,20" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path className={animated ? 'bird-3' : ''} d="M80,35 L90,25 L100,35" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path className={animated ? 'bird-4' : ''} d="M110,25 L118,17 L126,25" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);

export default HotAirBalloon;
