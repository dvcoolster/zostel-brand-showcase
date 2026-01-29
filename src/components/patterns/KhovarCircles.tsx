import React from 'react';

interface KhovarCirclesProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  backgroundColor?: string;
}

/**
 * Khovar Circles Pattern
 * Inspired by Khovar art from Jharkhand, India
 * Features interlocking circular patterns with geometric precision
 */
export const KhovarCircles: React.FC<KhovarCirclesProps> = ({
  width = 300,
  height = 300,
  className = '',
  animated = false,
  color = '#f15824',
  backgroundColor = 'transparent',
}) => {
  const radius = 30;
  const spacing = radius * 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes circle-pulse {
              0%, 100% { transform: scale(1); opacity: 0.8; }
              50% { transform: scale(1.05); opacity: 1; }
            }
            .khovar-circle { animation: circle-pulse 3s ease-in-out infinite; transform-origin: center; }
          `}
        </style>
      )}

      <rect width="300" height="300" fill={backgroundColor} />

      {/* Main interlocking circles */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => {
          const x = col * spacing + spacing / 2;
          const y = row * spacing + spacing / 2;
          const delay = (row + col) * 0.2;
          return (
            <g
              key={`${row}-${col}`}
              className={animated ? 'khovar-circle' : ''}
              style={animated ? { animationDelay: `${delay}s` } : undefined}
            >
              {/* Outer circle */}
              <circle
                cx={x}
                cy={y}
                r={radius}
                stroke={color}
                strokeWidth="2"
                fill="none"
              />
              {/* Inner decorative circle */}
              <circle
                cx={x}
                cy={y}
                r={radius * 0.6}
                stroke={color}
                strokeWidth="1"
                fill="none"
                opacity="0.6"
              />
              {/* Center dot */}
              <circle
                cx={x}
                cy={y}
                r="3"
                fill={color}
                opacity="0.8"
              />
            </g>
          );
        })
      )}

      {/* Connecting arcs between circles */}
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 4 }).map((_, col) => {
          const x = col * spacing + spacing;
          const y = row * spacing + spacing;
          return (
            <g key={`arc-${row}-${col}`} opacity="0.4">
              <circle
                cx={x}
                cy={y}
                r={radius * 0.4}
                stroke={color}
                strokeWidth="1"
                fill="none"
              />
            </g>
          );
        })
      )}
    </svg>
  );
};

/**
 * Khovar Mandala - Concentric decorative pattern
 */
export const KhovarMandala: React.FC<{
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
}> = ({
  size = 200,
  className = '',
  animated = false,
  color = '#f15824',
}) => {
  const rings = 5;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes mandala-rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes mandala-pulse {
              0%, 100% { opacity: 0.6; }
              50% { opacity: 1; }
            }
            .mandala-ring { animation: mandala-rotate 20s linear infinite; transform-origin: center; }
            .mandala-ring-reverse { animation: mandala-rotate 15s linear infinite reverse; transform-origin: center; }
            .mandala-center { animation: mandala-pulse 2s ease-in-out infinite; }
          `}
        </style>
      )}

      {/* Outer rings */}
      {Array.from({ length: rings }).map((_, i) => {
        const radius = 90 - i * 15;
        const isReverse = i % 2 === 1;
        return (
          <g
            key={i}
            className={animated ? (isReverse ? 'mandala-ring-reverse' : 'mandala-ring') : ''}
            style={animated ? { animationDuration: `${20 + i * 5}s` } : undefined}
          >
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke={color}
              strokeWidth={2 - i * 0.3}
              fill="none"
              opacity={1 - i * 0.15}
            />
            {/* Decorative dots on each ring */}
            {Array.from({ length: 8 + i * 4 }).map((_, j) => {
              const angle = (j * 360) / (8 + i * 4);
              const x = 100 + Math.cos((angle * Math.PI) / 180) * radius;
              const y = 100 + Math.sin((angle * Math.PI) / 180) * radius;
              return (
                <circle
                  key={j}
                  cx={x}
                  cy={y}
                  r={2 - i * 0.2}
                  fill={color}
                  opacity={0.8 - i * 0.1}
                />
              );
            })}
          </g>
        );
      })}

      {/* Center flower */}
      <g className={animated ? 'mandala-center' : ''}>
        <circle cx="100" cy="100" r="15" fill={color} />
        <circle cx="100" cy="100" r="8" fill="#FFFFFF" opacity="0.5" />
        {/* Petals */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45;
          const x = 100 + Math.cos((angle * Math.PI) / 180) * 22;
          const y = 100 + Math.sin((angle * Math.PI) / 180) * 22;
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="8"
              ry="4"
              fill={color}
              opacity="0.7"
              transform={`rotate(${angle} ${x} ${y})`}
            />
          );
        })}
      </g>
    </svg>
  );
};

export default KhovarCircles;
