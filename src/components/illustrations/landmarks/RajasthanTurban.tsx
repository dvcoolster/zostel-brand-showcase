import React from 'react';

interface LandmarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Rajasthan Turban - Colorful pagdi turban with curly mustache
 * Brand Manual Page 37
 */
export const RajasthanTurban: React.FC<LandmarkProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes turban-sway {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(2deg); }
          }
          @keyframes mustache-twitch {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(1.05); }
          }
          .turban { animation: turban-sway 3s ease-in-out infinite; transform-origin: 60px 80px; }
          .mustache { animation: mustache-twitch 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'turban' : ''}>
      {/* Turban layers - colorful stripes */}
      {/* Base layer - Pink */}
      <ellipse cx="60" cy="35" rx="45" ry="30" fill="#FF0066" />

      {/* Teal stripe */}
      <path
        d="M20,40 Q60,15 100,40 Q95,50 60,45 Q25,50 20,40"
        fill="#33CCCC"
      />

      {/* Green stripe */}
      <path
        d="M25,48 Q60,28 95,48 Q90,55 60,52 Q30,55 25,48"
        fill="#00AA77"
      />

      {/* Yellow stripe */}
      <path
        d="M30,55 Q60,40 90,55 Q85,62 60,58 Q35,62 30,55"
        fill="#FFAA00"
      />

      {/* Top folds */}
      <ellipse cx="60" cy="20" rx="25" ry="12" fill="#FF0066" />
      <ellipse cx="55" cy="18" rx="15" ry="8" fill="#33CCCC" />
      <ellipse cx="65" cy="22" rx="12" ry="6" fill="#00AA77" />

      {/* Turban ornament/brooch */}
      <circle cx="60" cy="25" r="6" fill="#FFAA00" />
      <circle cx="60" cy="25" r="4" fill="#FFFFFF" />
      <circle cx="60" cy="25" r="2" fill="#FF0066" />

      {/* Feather decoration */}
      <path
        d="M66,25 Q80,10 85,5 Q82,15 70,25"
        fill="#00AA77"
        stroke="#2b2b2a"
        strokeWidth="0.5"
      />

      {/* Face area (simplified) */}
      <ellipse cx="60" cy="75" rx="25" ry="20" fill="#E8B89D" />

      {/* Forehead/turban bottom edge */}
      <path
        d="M35,60 Q60,55 85,60"
        stroke="#FF0066"
        strokeWidth="4"
        fill="none"
      />
    </g>

    {/* Mustache - curly style */}
    <g className={animated ? 'mustache' : ''}>
      {/* Left curl */}
      <path
        d="M60,85 Q45,82 35,78 Q25,75 20,80 Q18,85 22,88 Q28,90 35,85"
        fill="#5A5A5A"
        stroke="#5A5A5A"
        strokeWidth="2"
      />

      {/* Right curl */}
      <path
        d="M60,85 Q75,82 85,78 Q95,75 100,80 Q102,85 98,88 Q92,90 85,85"
        fill="#5A5A5A"
        stroke="#5A5A5A"
        strokeWidth="2"
      />

      {/* Center connection */}
      <ellipse cx="60" cy="83" rx="8" ry="4" fill="#5A5A5A" />
    </g>

    {/* Eyes (simplified) */}
    <ellipse cx="50" cy="72" rx="4" ry="3" fill="#2b2b2a" />
    <ellipse cx="70" cy="72" rx="4" ry="3" fill="#2b2b2a" />

    {/* Nose */}
    <path
      d="M60,75 L58,82 Q60,84 62,82 L60,75"
      fill="#D4A084"
    />
  </svg>
);

export default RajasthanTurban;
