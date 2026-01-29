import React from 'react';

interface GondWaveProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  backgroundColor?: string;
}

/**
 * Gond Wave Pattern
 * Inspired by Gond tribal art from Madhya Pradesh, India
 * Features fish scale/wave patterns with fine line details
 */
export const GondWave: React.FC<GondWaveProps> = ({
  width = 400,
  height = 100,
  className = '',
  animated = false,
  color = '#33CCCC',
  backgroundColor = 'transparent',
}) => {
  const rows = 3;
  const cols = 12;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes wave-flow {
              0% { transform: translateX(0); }
              100% { transform: translateX(-33.33px); }
            }
            .wave-pattern { animation: wave-flow 2s linear infinite; }
          `}
        </style>
      )}

      <rect width="400" height="100" fill={backgroundColor} />

      <g className={animated ? 'wave-pattern' : ''}>
        {Array.from({ length: rows }).map((_, row) =>
          Array.from({ length: cols + 2 }).map((_, col) => {
            const x = col * 33.33 - 16.67 + (row % 2) * 16.67;
            const y = row * 33 + 10;
            return (
              <g key={`${row}-${col}`}>
                {/* Fish scale arc */}
                <path
                  d={`M${x},${y + 25} Q${x + 16.67},${y} ${x + 33.33},${y + 25}`}
                  stroke={color}
                  strokeWidth="2"
                  fill="none"
                />
                {/* Inner detail lines */}
                <path
                  d={`M${x + 5},${y + 22} Q${x + 16.67},${y + 8} ${x + 28.33},${y + 22}`}
                  stroke={color}
                  strokeWidth="1"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d={`M${x + 10},${y + 19} Q${x + 16.67},${y + 12} ${x + 23.33},${y + 19}`}
                  stroke={color}
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.4"
                />
              </g>
            );
          })
        )}
      </g>
    </svg>
  );
};

/**
 * Gond Dots Pattern - Dotted fill technique
 */
export const GondDots: React.FC<{
  width?: number;
  height?: number;
  className?: string;
  color?: string;
  animated?: boolean;
}> = ({
  width = 200,
  height = 200,
  className = '',
  color = '#f15824',
  animated = false,
}) => {
  const dotSpacing = 12;
  const rows = Math.floor(height / dotSpacing);
  const cols = Math.floor(width / dotSpacing);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes dot-pulse {
              0%, 100% { opacity: 0.3; r: 2; }
              50% { opacity: 0.8; r: 3; }
            }
            .gond-dot { animation: dot-pulse 2s ease-in-out infinite; }
          `}
        </style>
      )}

      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: cols }).map((_, col) => {
          const offset = row % 2 === 0 ? 0 : dotSpacing / 2;
          const x = col * dotSpacing + offset + dotSpacing / 2;
          const y = row * dotSpacing + dotSpacing / 2;
          const delay = (row + col) * 0.1;
          return (
            <circle
              key={`${row}-${col}`}
              className={animated ? 'gond-dot' : ''}
              cx={x}
              cy={y}
              r="2"
              fill={color}
              opacity="0.5"
              style={animated ? { animationDelay: `${delay}s` } : undefined}
            />
          );
        })
      )}
    </svg>
  );
};

/**
 * Gond Lines Pattern - Parallel line fill
 */
export const GondLines: React.FC<{
  width?: number;
  height?: number;
  className?: string;
  color?: string;
  direction?: 'horizontal' | 'vertical' | 'diagonal';
}> = ({
  width = 200,
  height = 100,
  className = '',
  color = '#2b2b2a',
  direction = 'horizontal',
}) => {
  const spacing = 6;
  const count = direction === 'vertical' ? Math.floor(width / spacing) : Math.floor(height / spacing);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {Array.from({ length: count }).map((_, i) => {
        if (direction === 'horizontal') {
          return (
            <line
              key={i}
              x1="0"
              y1={i * spacing + spacing / 2}
              x2={width}
              y2={i * spacing + spacing / 2}
              stroke={color}
              strokeWidth="1"
              opacity={0.3 + (i % 3) * 0.1}
            />
          );
        } else if (direction === 'vertical') {
          return (
            <line
              key={i}
              x1={i * spacing + spacing / 2}
              y1="0"
              x2={i * spacing + spacing / 2}
              y2={height}
              stroke={color}
              strokeWidth="1"
              opacity={0.3 + (i % 3) * 0.1}
            />
          );
        } else {
          return (
            <line
              key={i}
              x1={0}
              y1={i * spacing * 1.5}
              x2={i * spacing * 1.5 + width}
              y2={0}
              stroke={color}
              strokeWidth="1"
              opacity="0.3"
            />
          );
        }
      })}
    </svg>
  );
};

export default GondWave;
