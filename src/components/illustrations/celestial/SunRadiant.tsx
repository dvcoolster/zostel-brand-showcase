import React from 'react';

interface CelestialProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Sun Radiant - Circle with radiating lines
 * Brand Manual Page 32
 */
export const SunRadiant: React.FC<CelestialProps> = ({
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
          @keyframes sun-rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes sun-pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.9; }
          }
          .sun-rays { animation: sun-rotate 20s linear infinite; transform-origin: center; }
          .sun-core { animation: sun-pulse 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    {/* Radiating lines */}
    <g className={animated ? 'sun-rays' : ''} stroke="#FF6B6B" strokeWidth="3" strokeLinecap="round">
      {/* 12 rays at 30-degree intervals */}
      <line x1="50" y1="5" x2="50" y2="18" />
      <line x1="72" y1="11" x2="65" y2="22" />
      <line x1="89" y1="28" x2="78" y2="35" />
      <line x1="95" y1="50" x2="82" y2="50" />
      <line x1="89" y1="72" x2="78" y2="65" />
      <line x1="72" y1="89" x2="65" y2="78" />
      <line x1="50" y1="95" x2="50" y2="82" />
      <line x1="28" y1="89" x2="35" y2="78" />
      <line x1="11" y1="72" x2="22" y2="65" />
      <line x1="5" y1="50" x2="18" y2="50" />
      <line x1="11" y1="28" x2="22" y2="35" />
      <line x1="28" y1="11" x2="35" y2="22" />

      {/* Secondary shorter rays */}
      <line x1="61" y1="7" x2="58" y2="16" strokeWidth="2" opacity="0.7" />
      <line x1="81" y1="19" x2="73" y2="26" strokeWidth="2" opacity="0.7" />
      <line x1="93" y1="39" x2="83" y2="42" strokeWidth="2" opacity="0.7" />
      <line x1="93" y1="61" x2="83" y2="58" strokeWidth="2" opacity="0.7" />
      <line x1="81" y1="81" x2="73" y2="74" strokeWidth="2" opacity="0.7" />
      <line x1="61" y1="93" x2="58" y2="84" strokeWidth="2" opacity="0.7" />
      <line x1="39" y1="93" x2="42" y2="84" strokeWidth="2" opacity="0.7" />
      <line x1="19" y1="81" x2="27" y2="74" strokeWidth="2" opacity="0.7" />
      <line x1="7" y1="61" x2="17" y2="58" strokeWidth="2" opacity="0.7" />
      <line x1="7" y1="39" x2="17" y2="42" strokeWidth="2" opacity="0.7" />
      <line x1="19" y1="19" x2="27" y2="26" strokeWidth="2" opacity="0.7" />
      <line x1="39" y1="7" x2="42" y2="16" strokeWidth="2" opacity="0.7" />
    </g>

    {/* Sun core */}
    <circle className={animated ? 'sun-core' : ''} cx="50" cy="50" r="25" fill="#FF6B6B" />

    {/* Inner glow */}
    <circle cx="50" cy="50" r="18" fill="#FF8585" />
    <circle cx="50" cy="50" r="10" fill="#FFAA99" />
  </svg>
);

export default SunRadiant;
