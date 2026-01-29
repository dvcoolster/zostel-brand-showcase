import React from 'react';

interface CompassProps {
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  accentColor?: string;
}

/**
 * Navigation Compass Illustration
 * With animated needle finding north
 * Inspired by Zostel brand manual navigation elements
 */
export const Compass: React.FC<CompassProps> = ({
  size = 100,
  className = '',
  animated = false,
  color = '#2b2b2a',
  accentColor = '#f15824',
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
          @keyframes needle-find-north {
            0% { transform: rotate(0deg); }
            20% { transform: rotate(45deg); }
            40% { transform: rotate(-30deg); }
            60% { transform: rotate(20deg); }
            80% { transform: rotate(-10deg); }
            100% { transform: rotate(0deg); }
          }
          .compass-needle {
            animation: needle-find-north 2s ease-out forwards;
            transform-origin: center;
          }
        `}
      </style>
    )}

    {/* Outer ring */}
    <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="3" fill="none" />
    <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />

    {/* Direction markers */}
    <text x="50" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill={accentColor}>N</text>
    <text x="50" y="90" textAnchor="middle" fontSize="8" fill={color} opacity="0.6">S</text>
    <text x="88" y="53" textAnchor="middle" fontSize="8" fill={color} opacity="0.6">E</text>
    <text x="12" y="53" textAnchor="middle" fontSize="8" fill={color} opacity="0.6">W</text>

    {/* Tick marks */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      const x1 = 50 + Math.cos((angle - 90) * Math.PI / 180) * 36;
      const y1 = 50 + Math.sin((angle - 90) * Math.PI / 180) * 36;
      const x2 = 50 + Math.cos((angle - 90) * Math.PI / 180) * 40;
      const y2 = 50 + Math.sin((angle - 90) * Math.PI / 180) * 40;
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth={i % 3 === 0 ? 2 : 1}
          opacity={i % 3 === 0 ? 1 : 0.5}
        />
      );
    })}

    {/* Compass rose inner */}
    <g className={animated ? 'compass-needle' : ''}>
      {/* North pointer (red) */}
      <polygon points="50,20 55,50 50,45 45,50" fill={accentColor} />
      {/* South pointer (grey) */}
      <polygon points="50,80 45,50 50,55 55,50" fill={color} opacity="0.5" />
    </g>

    {/* Center pin */}
    <circle cx="50" cy="50" r="4" fill={color} />
    <circle cx="50" cy="50" r="2" fill="#FFFFFF" />
  </svg>
);

/**
 * Compass Rose - Decorative 8-point star compass
 */
export const CompassRose: React.FC<CompassProps> = ({
  size = 100,
  className = '',
  animated = false,
  color = '#2b2b2a',
  accentColor = '#f15824',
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
          @keyframes rose-rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .compass-rose {
            animation: rose-rotate 20s linear infinite;
            transform-origin: center;
          }
        `}
      </style>
    )}

    <g className={animated ? 'compass-rose' : ''}>
      {/* Main 4 points */}
      <polygon points="50,5 55,45 50,50 45,45" fill={accentColor} />
      <polygon points="95,50 55,55 50,50 55,45" fill={color} />
      <polygon points="50,95 45,55 50,50 55,55" fill={color} opacity="0.7" />
      <polygon points="5,50 45,45 50,50 45,55" fill={color} opacity="0.7" />

      {/* Diagonal 4 points */}
      <polygon points="82,18 58,48 50,50 52,42" fill={color} opacity="0.5" />
      <polygon points="82,82 52,58 50,50 58,52" fill={color} opacity="0.5" />
      <polygon points="18,82 42,52 50,50 48,58" fill={color} opacity="0.5" />
      <polygon points="18,18 48,42 50,50 42,48" fill={color} opacity="0.5" />
    </g>

    {/* Center */}
    <circle cx="50" cy="50" r="8" fill={accentColor} />
    <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
  </svg>
);

export default Compass;
