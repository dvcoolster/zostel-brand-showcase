import React from 'react';

interface MountainsProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  colors?: {
    back?: string;
    mid?: string;
    front?: string;
  };
}

/**
 * Geometric Mountains Illustration
 * Layered triangular mountains with parallax-style depth
 * Inspired by Zostel brand manual landscape illustrations
 */
export const Mountains: React.FC<MountainsProps> = ({
  width = 400,
  height = 200,
  className = '',
  animated = false,
  colors = {
    back: '#6688CC',   // Lavender/valley color
    mid: '#33CCCC',    // Aqua/water color
    front: '#00AA77',  // Teal/field color
  },
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes mountain-rise {
              from { transform: translateY(50px); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            .mountain-back { animation: mountain-rise 0.8s ease-out forwards; }
            .mountain-mid { animation: mountain-rise 0.8s ease-out 0.2s forwards; opacity: 0; }
            .mountain-front { animation: mountain-rise 0.8s ease-out 0.4s forwards; opacity: 0; }
          `}
        </style>
      )}

      {/* Back mountains - furthest layer */}
      <g className={animated ? 'mountain-back' : ''}>
        <polygon points="50,200 150,80 250,200" fill={colors.back} opacity="0.6" />
        <polygon points="180,200 280,60 380,200" fill={colors.back} opacity="0.5" />
      </g>

      {/* Mid mountains */}
      <g className={animated ? 'mountain-mid' : ''}>
        <polygon points="0,200 100,100 200,200" fill={colors.mid} opacity="0.8" />
        <polygon points="150,200 250,90 350,200" fill={colors.mid} opacity="0.7" />
      </g>

      {/* Front mountains - closest layer */}
      <g className={animated ? 'mountain-front' : ''}>
        <polygon points="80,200 180,130 280,200" fill={colors.front} />
        <polygon points="250,200 330,140 400,200" fill={colors.front} opacity="0.9" />
      </g>

      {/* Snow caps */}
      <polygon points="100,100 115,115 85,115" fill="#FFFFFF" opacity="0.9" />
      <polygon points="250,90 265,108 235,108" fill="#FFFFFF" opacity="0.9" />
      <polygon points="150,80 162,95 138,95" fill="#FFFFFF" opacity="0.8" />
    </svg>
  );
};

/**
 * Single Mountain Peak - For smaller use cases
 */
export const MountainPeak: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({
  size = 100,
  color = '#00AA77',
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <polygon points="50,10 90,90 10,90" fill={color} />
    <polygon points="50,10 60,28 40,28" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

export default Mountains;
