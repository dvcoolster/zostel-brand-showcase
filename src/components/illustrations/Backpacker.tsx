import React from 'react';

interface BackpackerProps {
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
  accentColor?: string;
}

/**
 * Backpacker Silhouette
 * Simplified geometric hiker figure
 * Inspired by Zostel brand manual people illustrations
 */
export const Backpacker: React.FC<BackpackerProps> = ({
  size = 120,
  className = '',
  animated = false,
  color = '#f15824',
  accentColor = '#2b2b2a',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes walk {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
          .backpacker-body { animation: walk 0.8s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'backpacker-body' : ''}>
      {/* Head */}
      <circle cx="40" cy="18" r="12" fill={accentColor} />

      {/* Body */}
      <rect x="30" y="32" width="20" height="35" rx="3" fill={color} />

      {/* Backpack */}
      <rect x="50" y="35" width="15" height="28" rx="2" fill={accentColor} opacity="0.8" />
      <rect x="52" y="40" width="4" height="8" rx="1" fill="#FFAA00" />

      {/* Arms */}
      <rect x="22" y="35" width="8" height="25" rx="3" fill={accentColor} transform="rotate(-10 22 35)" />

      {/* Legs */}
      <rect x="32" y="67" width="8" height="35" rx="3" fill={accentColor} transform="rotate(-5 32 67)" />
      <rect x="42" y="67" width="8" height="35" rx="3" fill={accentColor} transform="rotate(8 42 67)" />

      {/* Walking stick */}
      <line x1="18" y1="45" x2="12" y2="105" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
    </g>
  </svg>
);

/**
 * Hiker climbing figure
 */
export const Climber: React.FC<BackpackerProps> = ({
  size = 100,
  className = '',
  animated = false,
  color = '#FF0066',
  accentColor = '#2b2b2a',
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
          @keyframes climb {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-5px) rotate(2deg); }
          }
          .climber-body { animation: climb 1.2s ease-in-out infinite; transform-origin: bottom center; }
        `}
      </style>
    )}

    <g className={animated ? 'climber-body' : ''}>
      {/* Head */}
      <circle cx="45" cy="25" r="10" fill={accentColor} />

      {/* Body - reaching up */}
      <rect x="38" y="35" width="15" height="25" rx="2" fill={color} />

      {/* Arms reaching up */}
      <rect x="53" y="20" width="6" height="25" rx="2" fill={accentColor} transform="rotate(30 53 20)" />
      <rect x="32" y="30" width="6" height="20" rx="2" fill={accentColor} transform="rotate(-20 32 30)" />

      {/* Legs - climbing pose */}
      <rect x="38" y="58" width="6" height="25" rx="2" fill={accentColor} transform="rotate(-15 38 58)" />
      <rect x="48" y="58" width="6" height="22" rx="2" fill={accentColor} transform="rotate(25 48 58)" />
    </g>

    {/* Rock/cliff edge */}
    <polygon points="70,50 100,40 100,100 70,100" fill="#9999AA" opacity="0.3" />
  </svg>
);

/**
 * Cyclist figure
 */
export const Cyclist: React.FC<BackpackerProps> = ({
  size = 120,
  className = '',
  animated = false,
  color = '#33CCCC',
  accentColor = '#2b2b2a',
}) => (
  <svg
    width={size}
    height={size * 0.7}
    viewBox="0 0 120 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes wheel-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes bike-move {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(3px); }
          }
          .wheel { animation: wheel-spin 0.5s linear infinite; transform-origin: center; }
          .bike-body { animation: bike-move 0.3s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'bike-body' : ''}>
      {/* Back wheel */}
      <g className={animated ? 'wheel' : ''} style={{ transformOrigin: '25px 60px' }}>
        <circle cx="25" cy="60" r="18" stroke={accentColor} strokeWidth="3" fill="none" />
        <circle cx="25" cy="60" r="3" fill={accentColor} />
        {[0, 45, 90, 135].map(angle => (
          <line
            key={angle}
            x1="25"
            y1="60"
            x2={25 + Math.cos(angle * Math.PI / 180) * 15}
            y2={60 + Math.sin(angle * Math.PI / 180) * 15}
            stroke={accentColor}
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Front wheel */}
      <g className={animated ? 'wheel' : ''} style={{ transformOrigin: '95px 60px' }}>
        <circle cx="95" cy="60" r="18" stroke={accentColor} strokeWidth="3" fill="none" />
        <circle cx="95" cy="60" r="3" fill={accentColor} />
        {[0, 45, 90, 135].map(angle => (
          <line
            key={angle}
            x1="95"
            y1="60"
            x2={95 + Math.cos(angle * Math.PI / 180) * 15}
            y2={60 + Math.sin(angle * Math.PI / 180) * 15}
            stroke={accentColor}
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Frame */}
      <polygon points="25,60 60,35 95,60 60,60" stroke={color} strokeWidth="3" fill="none" />
      <line x1="60" y1="35" x2="60" y2="60" stroke={color} strokeWidth="3" />
      <line x1="60" y1="35" x2="75" y2="25" stroke={color} strokeWidth="3" />

      {/* Rider */}
      <circle cx="55" cy="18" r="8" fill={accentColor} />
      <rect x="52" y="26" width="10" height="15" rx="2" fill={color} />
      <line x1="55" y1="40" x2="45" y2="55" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
      <line x1="55" y1="40" x2="65" y2="52" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);

export default Backpacker;
