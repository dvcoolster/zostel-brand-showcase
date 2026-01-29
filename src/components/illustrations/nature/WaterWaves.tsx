import React from 'react';

interface NatureProps {
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Water Waves - Zigzag wave pattern strip
 * Brand Manual Page 33
 */
export const WaterWaves: React.FC<NatureProps> = ({
  width = 200,
  height = 60,
  className = '',
  animated = false,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 200 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes wave-flow {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50px); }
          }
          .wave-pattern { animation: wave-flow 2s linear infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'wave-pattern' : ''}>
      {/* Wave row 1 */}
      <path
        d="M-20,15 L0,5 L20,15 L40,5 L60,15 L80,5 L100,15 L120,5 L140,15 L160,5 L180,15 L200,5 L220,15 L240,5"
        stroke="#33CCCC"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wave row 2 */}
      <path
        d="M-20,30 L0,20 L20,30 L40,20 L60,30 L80,20 L100,30 L120,20 L140,30 L160,20 L180,30 L200,20 L220,30 L240,20"
        stroke="#FFFFFF"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wave row 3 */}
      <path
        d="M-20,45 L0,35 L20,45 L40,35 L60,45 L80,35 L100,45 L120,35 L140,45 L160,35 L180,45 L200,35 L220,45 L240,35"
        stroke="#33CCCC"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wave row 4 */}
      <path
        d="M-20,60 L0,50 L20,60 L40,50 L60,60 L80,50 L100,60 L120,50 L140,60 L160,50 L180,60 L200,50 L220,60 L240,50"
        stroke="#FFFFFF"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </g>
  </svg>
);

export default WaterWaves;
