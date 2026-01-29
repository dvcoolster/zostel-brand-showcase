import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Signpost - Directional sign on post with thick border
 * Brand Manual Page 38
 */
export const IconSignpost: React.FC<IconProps> = ({
  size = 60,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes sign-swing {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(2deg); }
            75% { transform: rotate(-2deg); }
          }
          .icon-signpost { animation: sign-swing 3s ease-in-out infinite; transform-origin: 30px 55px; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-signpost' : ''} stroke="#FFAA00" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Post */}
      <line x1="30" y1="55" x2="30" y2="12" />

      {/* Top sign pointing right */}
      <polygon points="22,12 50,12 55,18 50,24 22,24" />

      {/* Middle sign pointing left */}
      <polygon points="38,28 10,28 5,34 10,40 38,40" />

      {/* Sign text lines */}
      <line x1="28" y1="18" x2="45" y2="18" strokeWidth="2" />
      <line x1="15" y1="34" x2="32" y2="34" strokeWidth="2" />
    </g>
  </svg>
);

export default IconSignpost;
