import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Triangle Nested Tree - Green triangle with smaller green triangle cutout
 * Brand Manual Page 32
 */
export const TriangleNested: React.FC<TreeProps> = ({
  size = 100,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes nested-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(0.95); }
          }
          .inner-triangle { animation: nested-pulse 2.5s ease-in-out infinite; transform-origin: 50px 60px; }
        `}
      </style>
    )}
    {/* Trunk */}
    <rect x="45" y="95" width="10" height="25" fill="#2b2b2a" />

    {/* Outer green triangle */}
    <polygon points="50,5 95,95 5,95" fill="#00AA77" />

    {/* Inner cutout triangle (lighter/background color to create cutout effect) */}
    <polygon
      className={animated ? 'inner-triangle' : ''}
      points="50,30 75,75 25,75"
      fill="#FFFFFF"
      opacity="0.95"
    />

    {/* Inner green triangle to create nested effect */}
    <polygon
      className={animated ? 'inner-triangle' : ''}
      points="50,40 68,70 32,70"
      fill="#00AA77"
    />
  </svg>
);

export default TriangleNested;
