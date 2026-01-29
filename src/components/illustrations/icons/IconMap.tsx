import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Map - Folded map with route with thick border
 * Brand Manual Page 38
 */
export const IconMap: React.FC<IconProps> = ({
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
          @keyframes map-unfold {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(1.02); }
          }
          .icon-map { animation: map-unfold 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-map' : ''} stroke="#FFAA00" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Map outline - folded paper */}
      <polygon points="5,10 20,5 40,12 55,8 55,50 40,55 20,48 5,52" />

      {/* Fold lines */}
      <line x1="20" y1="5" x2="20" y2="48" strokeWidth="2" />
      <line x1="40" y1="12" x2="40" y2="55" strokeWidth="2" />

      {/* Route/path on map */}
      <path d="M12,20 Q18,25 15,32 Q12,38 18,42" strokeWidth="2.5" stroke="#f15824" />

      {/* Destination marker */}
      <circle cx="18" cy="42" r="3" fill="#f15824" stroke="#f15824" strokeWidth="2" />

      {/* Starting point */}
      <circle cx="12" cy="20" r="2" fill="#FFAA00" />

      {/* Terrain marks */}
      <path d="M28,22 L32,18 L36,22" strokeWidth="2" />
      <path d="M45,30 L48,26 L51,30" strokeWidth="2" />
    </g>
  </svg>
);

export default IconMap;
