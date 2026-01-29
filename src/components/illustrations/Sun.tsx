import React from 'react';

interface SunProps {
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  rayColor?: string;
}

/**
 * Radiating Sun Illustration
 * Geometric sun with dotted rays pattern
 * Inspired by Zostel brand manual celestial elements
 */
export const Sun: React.FC<SunProps> = ({
  size = 120,
  className = '',
  animated = false,
  color = '#FFAA00',      // Sunny yellow
  rayColor = '#FF5500',   // Deep orange
}) => {
  const rays = 12;
  const rayLength = 15;

  return (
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
            @keyframes sun-pulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.05); }
            }
            @keyframes ray-rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .sun-core { animation: sun-pulse 3s ease-in-out infinite; transform-origin: center; }
            .sun-rays { animation: ray-rotate 30s linear infinite; transform-origin: center; }
          `}
        </style>
      )}

      {/* Rays */}
      <g className={animated ? 'sun-rays' : ''}>
        {Array.from({ length: rays }).map((_, i) => {
          const angle = (i * 360) / rays;
          const x1 = 50 + Math.cos((angle * Math.PI) / 180) * 28;
          const y1 = 50 + Math.sin((angle * Math.PI) / 180) * 28;
          const x2 = 50 + Math.cos((angle * Math.PI) / 180) * (28 + rayLength);
          const y2 = 50 + Math.sin((angle * Math.PI) / 180) * (28 + rayLength);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={rayColor}
              strokeWidth="3"
              strokeLinecap="round"
              opacity={i % 2 === 0 ? 1 : 0.6}
            />
          );
        })}
      </g>

      {/* Core circle */}
      <circle
        className={animated ? 'sun-core' : ''}
        cx="50"
        cy="50"
        r="22"
        fill={color}
      />

      {/* Inner detail */}
      <circle cx="50" cy="50" r="15" fill={rayColor} opacity="0.3" />

      {/* Dotted pattern around core */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8 + 22.5;
        const x = 50 + Math.cos((angle * Math.PI) / 180) * 18;
        const y = 50 + Math.sin((angle * Math.PI) / 180) * 18;
        return (
          <circle key={i} cx={x} cy={y} r="1.5" fill="#FFFFFF" opacity="0.8" />
        );
      })}
    </svg>
  );
};

/**
 * Moon with dotted spiral pattern
 */
export const Moon: React.FC<{
  size?: number;
  className?: string;
  animated?: boolean;
}> = ({
  size = 80,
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
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
          }
          .moon-body { animation: moon-glow 4s ease-in-out infinite; }
        `}
      </style>
    )}

    {/* Moon body - crescent effect */}
    <circle className={animated ? 'moon-body' : ''} cx="50" cy="50" r="30" fill="#F0EDDE" />
    <circle cx="62" cy="45" r="22" fill="#2b2b2a" opacity="0.05" />

    {/* Dotted spiral pattern */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30 + i * 15;
      const radius = 8 + i * 1.5;
      const x = 45 + Math.cos((angle * Math.PI) / 180) * radius;
      const y = 50 + Math.sin((angle * Math.PI) / 180) * radius;
      return (
        <circle key={i} cx={x} cy={y} r="1" fill="#9999AA" opacity={0.3 + i * 0.05} />
      );
    })}
  </svg>
);

export default Sun;
