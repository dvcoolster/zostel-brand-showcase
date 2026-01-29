import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Zostel Star - The Zostel logo asterisk/star symbol
 * Brand Manual Page 32
 */
export const ZostelStar: React.FC<TreeProps> = ({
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
          @keyframes star-rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes star-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .star-body {
            animation: star-pulse 2s ease-in-out infinite;
            transform-origin: center;
          }
        `}
      </style>
    )}

    <g className={animated ? 'star-body' : ''}>
      {/* 6-pointed asterisk star */}
      {/* Vertical line */}
      <line x1="50" y1="10" x2="50" y2="90" stroke="#f15824" strokeWidth="8" strokeLinecap="round" />

      {/* Diagonal line - top-left to bottom-right */}
      <line x1="15" y1="27" x2="85" y2="73" stroke="#f15824" strokeWidth="8" strokeLinecap="round" />

      {/* Diagonal line - top-right to bottom-left */}
      <line x1="85" y1="27" x2="15" y2="73" stroke="#f15824" strokeWidth="8" strokeLinecap="round" />

      {/* Center circle */}
      <circle cx="50" cy="50" r="10" fill="#f15824" />
    </g>
  </svg>
);

export default ZostelStar;
