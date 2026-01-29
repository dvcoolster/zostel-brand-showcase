import React from 'react';

interface CampfireProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Campfire Illustration
 * With animated flickering flames
 * Inspired by Zostel brand manual backpacking elements
 */
export const Campfire: React.FC<CampfireProps> = ({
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
          @keyframes flame-flicker {
            0%, 100% { transform: scaleY(1) scaleX(1); opacity: 1; }
            25% { transform: scaleY(1.1) scaleX(0.95); opacity: 0.9; }
            50% { transform: scaleY(0.95) scaleX(1.05); opacity: 1; }
            75% { transform: scaleY(1.05) scaleX(0.98); opacity: 0.95; }
          }
          @keyframes flame-flicker-delay {
            0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.8; }
            30% { transform: scaleY(1.08) scaleX(0.92); opacity: 0.9; }
            60% { transform: scaleY(0.92) scaleX(1.08); opacity: 0.85; }
          }
          .flame-main { animation: flame-flicker 0.5s ease-in-out infinite; transform-origin: bottom center; }
          .flame-left { animation: flame-flicker-delay 0.4s ease-in-out infinite; transform-origin: bottom center; }
          .flame-right { animation: flame-flicker-delay 0.6s ease-in-out 0.2s infinite; transform-origin: bottom center; }
        `}
      </style>
    )}

    {/* Wood logs */}
    <rect x="20" y="75" width="60" height="8" rx="4" fill="#8B4513" transform="rotate(-10 50 79)" />
    <rect x="20" y="78" width="60" height="8" rx="4" fill="#5D3A1A" transform="rotate(10 50 82)" />
    <rect x="35" y="82" width="30" height="6" rx="3" fill="#8B4513" />

    {/* Flames */}
    <g>
      {/* Main center flame */}
      <path
        className={animated ? 'flame-main' : ''}
        d="M50,25 Q60,40 55,55 Q50,65 50,75 Q50,65 45,55 Q40,40 50,25"
        fill="#f15824"
      />
      <path
        className={animated ? 'flame-main' : ''}
        d="M50,35 Q55,45 52,58 Q50,65 48,58 Q45,45 50,35"
        fill="#FFAA00"
      />

      {/* Left flame */}
      <path
        className={animated ? 'flame-left' : ''}
        d="M38,45 Q45,55 42,65 Q40,72 38,65 Q32,55 38,45"
        fill="#FF5500"
        opacity="0.9"
      />

      {/* Right flame */}
      <path
        className={animated ? 'flame-right' : ''}
        d="M62,45 Q68,55 65,65 Q62,72 60,65 Q55,55 62,45"
        fill="#FF5500"
        opacity="0.9"
      />

      {/* Sparks */}
      <circle cx="45" cy="30" r="1.5" fill="#FFAA00" opacity="0.8" />
      <circle cx="55" cy="28" r="1" fill="#FFAA00" opacity="0.6" />
      <circle cx="52" cy="22" r="1" fill="#f15824" opacity="0.7" />
    </g>

    {/* Stones around fire */}
    <ellipse cx="15" cy="85" rx="8" ry="5" fill="#666666" />
    <ellipse cx="85" cy="85" rx="8" ry="5" fill="#666666" />
    <ellipse cx="25" cy="90" rx="6" ry="4" fill="#888888" />
    <ellipse cx="75" cy="90" rx="6" ry="4" fill="#888888" />
  </svg>
);

/**
 * Smoke wisps for atmosphere
 */
export const Smoke: React.FC<{
  size?: number;
  className?: string;
  animated?: boolean;
}> = ({
  size = 60,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 1.5}
    viewBox="0 0 60 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes smoke-rise {
            0% { transform: translateY(0) scaleX(1); opacity: 0.4; }
            50% { transform: translateY(-20px) scaleX(1.2); opacity: 0.2; }
            100% { transform: translateY(-40px) scaleX(1.5); opacity: 0; }
          }
          .smoke-1 { animation: smoke-rise 3s ease-out infinite; }
          .smoke-2 { animation: smoke-rise 3s ease-out 1s infinite; }
          .smoke-3 { animation: smoke-rise 3s ease-out 2s infinite; }
        `}
      </style>
    )}

    <path
      className={animated ? 'smoke-1' : ''}
      d="M30,80 Q20,60 30,50 Q40,40 30,20"
      stroke="#9999AA"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
      opacity="0.4"
    />
    <path
      className={animated ? 'smoke-2' : ''}
      d="M35,85 Q45,65 35,55 Q25,45 35,25"
      stroke="#9999AA"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      opacity="0.3"
    />
    <path
      className={animated ? 'smoke-3' : ''}
      d="M25,82 Q15,62 25,52 Q35,42 25,22"
      stroke="#9999AA"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      opacity="0.3"
    />
  </svg>
);

export default Campfire;
