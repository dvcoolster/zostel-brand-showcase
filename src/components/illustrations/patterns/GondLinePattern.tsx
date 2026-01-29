import React from 'react';

interface PatternProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  asBackground?: boolean;
}

/**
 * Gond Line Pattern - Horizontal lines with vertical bars (Gond art style)
 * Brand Manual Page 35
 */
export const GondLinePattern: React.FC<PatternProps> = ({
  width = 200,
  height = 200,
  className = '',
  animated = false,
  asBackground = false,
}) => {
  const patternId = `gond-line-${Math.random().toString(36).substr(2, 9)}`;

  if (asBackground) {
    return (
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <pattern id={patternId} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            {/* Horizontal lines */}
            <line x1="0" y1="10" x2="30" y2="10" stroke="#E07850" strokeWidth="2" />
            <line x1="0" y1="20" x2="30" y2="20" stroke="#E07850" strokeWidth="2" />
            {/* Vertical bar */}
            <line x1="15" y1="0" x2="15" y2="30" stroke="#E07850" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes line-pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.7; }
            }
            .gond-lines line:nth-child(odd) { animation: line-pulse 2s ease-in-out infinite; }
            .gond-lines line:nth-child(even) { animation: line-pulse 2s ease-in-out 0.3s infinite; }
          `}
        </style>
      )}

      {/* Background - terracotta/coral tint */}
      <rect width="200" height="200" fill="#FFF5F0" />

      <g className={animated ? 'gond-lines' : ''} stroke="#E07850">
        {/* Horizontal lines - groups */}
        {/* Group 1 */}
        <line x1="0" y1="10" x2="200" y2="10" strokeWidth="2" />
        <line x1="0" y1="15" x2="200" y2="15" strokeWidth="2" />
        <line x1="0" y1="20" x2="200" y2="20" strokeWidth="2" />

        {/* Group 2 */}
        <line x1="0" y1="40" x2="200" y2="40" strokeWidth="2" />
        <line x1="0" y1="45" x2="200" y2="45" strokeWidth="2" />
        <line x1="0" y1="50" x2="200" y2="50" strokeWidth="2" />

        {/* Group 3 */}
        <line x1="0" y1="70" x2="200" y2="70" strokeWidth="2" />
        <line x1="0" y1="75" x2="200" y2="75" strokeWidth="2" />
        <line x1="0" y1="80" x2="200" y2="80" strokeWidth="2" />

        {/* Group 4 */}
        <line x1="0" y1="100" x2="200" y2="100" strokeWidth="2" />
        <line x1="0" y1="105" x2="200" y2="105" strokeWidth="2" />
        <line x1="0" y1="110" x2="200" y2="110" strokeWidth="2" />

        {/* Group 5 */}
        <line x1="0" y1="130" x2="200" y2="130" strokeWidth="2" />
        <line x1="0" y1="135" x2="200" y2="135" strokeWidth="2" />
        <line x1="0" y1="140" x2="200" y2="140" strokeWidth="2" />

        {/* Group 6 */}
        <line x1="0" y1="160" x2="200" y2="160" strokeWidth="2" />
        <line x1="0" y1="165" x2="200" y2="165" strokeWidth="2" />
        <line x1="0" y1="170" x2="200" y2="170" strokeWidth="2" />

        {/* Group 7 */}
        <line x1="0" y1="190" x2="200" y2="190" strokeWidth="2" />
        <line x1="0" y1="195" x2="200" y2="195" strokeWidth="2" />
        <line x1="0" y1="200" x2="200" y2="200" strokeWidth="2" />

        {/* Vertical bars - thicker */}
        <line x1="25" y1="0" x2="25" y2="200" strokeWidth="4" />
        <line x1="75" y1="0" x2="75" y2="200" strokeWidth="4" />
        <line x1="125" y1="0" x2="125" y2="200" strokeWidth="4" />
        <line x1="175" y1="0" x2="175" y2="200" strokeWidth="4" />

        {/* Decorative dots at intersections */}
        {[25, 75, 125, 175].map(x =>
          [15, 45, 75, 105, 135, 165, 195].map(y => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#E07850" />
          ))
        )}
      </g>
    </svg>
  );
};

export default GondLinePattern;
