import React from 'react';

interface BackpackingProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Compass Rose Full - 4-point star compass with N/E/S/W
 * Brand Manual Page 36
 */
export const CompassRoseFull: React.FC<BackpackingProps> = ({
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
          @keyframes compass-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes needle-wobble {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(5deg); }
            75% { transform: rotate(-5deg); }
          }
          .compass-needle { animation: needle-wobble 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    {/* Outer circle */}
    <circle cx="50" cy="50" r="45" stroke="#99DD00" strokeWidth="3" fill="none" />

    {/* Inner circle */}
    <circle cx="50" cy="50" r="35" stroke="#99DD00" strokeWidth="2" fill="none" />

    {/* Compass rose points */}
    <g className={animated ? 'compass-needle' : ''}>
      {/* North point - main */}
      <polygon points="50,8 45,45 55,45" fill="#99DD00" />
      <polygon points="50,8 45,45 50,50" fill="#2b2b2a" opacity="0.3" />

      {/* South point */}
      <polygon points="50,92 45,55 55,55" fill="#99DD00" />
      <polygon points="50,92 55,55 50,50" fill="#2b2b2a" opacity="0.3" />

      {/* East point */}
      <polygon points="92,50 55,45 55,55" fill="#99DD00" />
      <polygon points="92,50 55,55 50,50" fill="#2b2b2a" opacity="0.3" />

      {/* West point */}
      <polygon points="8,50 45,45 45,55" fill="#99DD00" />
      <polygon points="8,50 45,45 50,50" fill="#2b2b2a" opacity="0.3" />

      {/* Center circle */}
      <circle cx="50" cy="50" r="8" fill="#33CCCC" />
      <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
    </g>

    {/* Direction labels */}
    <text x="50" y="22" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2b2b2a">N</text>
    <text x="50" y="85" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2b2b2a">S</text>
    <text x="82" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2b2b2a">E</text>
    <text x="18" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2b2b2a">W</text>

    {/* Degree marks */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
      <line
        key={i}
        x1={50 + 42 * Math.cos((angle - 90) * Math.PI / 180)}
        y1={50 + 42 * Math.sin((angle - 90) * Math.PI / 180)}
        x2={50 + 45 * Math.cos((angle - 90) * Math.PI / 180)}
        y2={50 + 45 * Math.sin((angle - 90) * Math.PI / 180)}
        stroke="#99DD00"
        strokeWidth="2"
      />
    ))}
  </svg>
);

export default CompassRoseFull;
