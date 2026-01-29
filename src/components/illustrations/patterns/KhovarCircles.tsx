import React from 'react';

interface PatternProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  asBackground?: boolean;
}

/**
 * Khovar Circles - Interlocking circle grid (Khovar art style)
 * Brand Manual Page 34
 */
export const KhovarCircles: React.FC<PatternProps> = ({
  width = 200,
  height = 200,
  className = '',
  animated = false,
  asBackground = false,
}) => {
  const patternId = `khovar-circles-${Math.random().toString(36).substr(2, 9)}`;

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
          <pattern id={patternId} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            {/* Interlocking circles */}
            <circle cx="0" cy="0" r="15" stroke="#D4C4A8" strokeWidth="2" fill="none" />
            <circle cx="40" cy="0" r="15" stroke="#D4C4A8" strokeWidth="2" fill="none" />
            <circle cx="0" cy="40" r="15" stroke="#D4C4A8" strokeWidth="2" fill="none" />
            <circle cx="40" cy="40" r="15" stroke="#D4C4A8" strokeWidth="2" fill="none" />
            <circle cx="20" cy="20" r="15" stroke="#D4C4A8" strokeWidth="2" fill="none" />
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
            @keyframes khovar-pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.7; }
            }
            .khovar-pattern circle:nth-child(odd) { animation: khovar-pulse 2s ease-in-out infinite; }
            .khovar-pattern circle:nth-child(even) { animation: khovar-pulse 2s ease-in-out 0.5s infinite; }
          `}
        </style>
      )}

      {/* Background */}
      <rect width="200" height="200" fill="#F5F0E6" />

      {/* Interlocking circle pattern */}
      <g className={animated ? 'khovar-pattern' : ''} stroke="#D4C4A8" strokeWidth="2.5" fill="none">
        {/* Row 1 */}
        <circle cx="0" cy="0" r="20" />
        <circle cx="40" cy="0" r="20" />
        <circle cx="80" cy="0" r="20" />
        <circle cx="120" cy="0" r="20" />
        <circle cx="160" cy="0" r="20" />
        <circle cx="200" cy="0" r="20" />

        {/* Row 1.5 - offset */}
        <circle cx="20" cy="20" r="20" />
        <circle cx="60" cy="20" r="20" />
        <circle cx="100" cy="20" r="20" />
        <circle cx="140" cy="20" r="20" />
        <circle cx="180" cy="20" r="20" />

        {/* Row 2 */}
        <circle cx="0" cy="40" r="20" />
        <circle cx="40" cy="40" r="20" />
        <circle cx="80" cy="40" r="20" />
        <circle cx="120" cy="40" r="20" />
        <circle cx="160" cy="40" r="20" />
        <circle cx="200" cy="40" r="20" />

        {/* Row 2.5 - offset */}
        <circle cx="20" cy="60" r="20" />
        <circle cx="60" cy="60" r="20" />
        <circle cx="100" cy="60" r="20" />
        <circle cx="140" cy="60" r="20" />
        <circle cx="180" cy="60" r="20" />

        {/* Row 3 */}
        <circle cx="0" cy="80" r="20" />
        <circle cx="40" cy="80" r="20" />
        <circle cx="80" cy="80" r="20" />
        <circle cx="120" cy="80" r="20" />
        <circle cx="160" cy="80" r="20" />
        <circle cx="200" cy="80" r="20" />

        {/* Row 3.5 - offset */}
        <circle cx="20" cy="100" r="20" />
        <circle cx="60" cy="100" r="20" />
        <circle cx="100" cy="100" r="20" />
        <circle cx="140" cy="100" r="20" />
        <circle cx="180" cy="100" r="20" />

        {/* Row 4 */}
        <circle cx="0" cy="120" r="20" />
        <circle cx="40" cy="120" r="20" />
        <circle cx="80" cy="120" r="20" />
        <circle cx="120" cy="120" r="20" />
        <circle cx="160" cy="120" r="20" />
        <circle cx="200" cy="120" r="20" />

        {/* Row 4.5 - offset */}
        <circle cx="20" cy="140" r="20" />
        <circle cx="60" cy="140" r="20" />
        <circle cx="100" cy="140" r="20" />
        <circle cx="140" cy="140" r="20" />
        <circle cx="180" cy="140" r="20" />

        {/* Row 5 */}
        <circle cx="0" cy="160" r="20" />
        <circle cx="40" cy="160" r="20" />
        <circle cx="80" cy="160" r="20" />
        <circle cx="120" cy="160" r="20" />
        <circle cx="160" cy="160" r="20" />
        <circle cx="200" cy="160" r="20" />

        {/* Row 5.5 - offset */}
        <circle cx="20" cy="180" r="20" />
        <circle cx="60" cy="180" r="20" />
        <circle cx="100" cy="180" r="20" />
        <circle cx="140" cy="180" r="20" />
        <circle cx="180" cy="180" r="20" />

        {/* Row 6 */}
        <circle cx="0" cy="200" r="20" />
        <circle cx="40" cy="200" r="20" />
        <circle cx="80" cy="200" r="20" />
        <circle cx="120" cy="200" r="20" />
        <circle cx="160" cy="200" r="20" />
        <circle cx="200" cy="200" r="20" />
      </g>
    </svg>
  );
};

export default KhovarCircles;
