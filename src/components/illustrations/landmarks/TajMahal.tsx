import React from 'react';

interface LandmarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Taj Mahal - Detailed Taj Mahal with minarets
 * Brand Manual Page 37
 */
export const TajMahal: React.FC<LandmarkProps> = ({
  size = 150,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.85}
    viewBox="0 0 180 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes taj-shimmer {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.9; }
          }
          .taj-main { animation: taj-shimmer 4s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'taj-main' : ''}>
      {/* Left minaret */}
      <rect x="10" y="50" width="12" height="95" fill="#5A5A5A" />
      <circle cx="16" cy="50" r="8" fill="#5A5A5A" />
      <ellipse cx="16" cy="42" rx="4" ry="6" fill="#33CCCC" />

      {/* Right minaret */}
      <rect x="158" y="50" width="12" height="95" fill="#5A5A5A" />
      <circle cx="164" cy="50" r="8" fill="#5A5A5A" />
      <ellipse cx="164" cy="42" rx="4" ry="6" fill="#33CCCC" />

      {/* Main platform */}
      <rect x="25" y="130" width="130" height="15" fill="#5A5A5A" />

      {/* Main building base */}
      <rect x="40" y="75" width="100" height="55" fill="#5A5A5A" />

      {/* Main dome */}
      <ellipse cx="90" cy="45" rx="35" ry="35" fill="#5A5A5A" />

      {/* Dome top finial */}
      <ellipse cx="90" cy="12" rx="4" ry="8" fill="#33CCCC" />
      <line x1="90" y1="20" x2="90" y2="30" stroke="#5A5A5A" strokeWidth="3" />

      {/* Main arch entrance */}
      <path
        d="M70,130 L70,95 Q90,70 110,95 L110,130 Z"
        fill="#FFFFFF"
      />

      {/* Inner arch */}
      <path
        d="M75,130 L75,100 Q90,80 105,100 L105,130 Z"
        fill="#33CCCC"
        opacity="0.3"
      />

      {/* Side small domes */}
      <ellipse cx="55" cy="70" rx="12" ry="12" fill="#5A5A5A" />
      <ellipse cx="55" cy="62" rx="2" ry="4" fill="#33CCCC" />

      <ellipse cx="125" cy="70" rx="12" ry="12" fill="#5A5A5A" />
      <ellipse cx="125" cy="62" rx="2" ry="4" fill="#33CCCC" />

      {/* Side arches */}
      <path
        d="M45,130 L45,105 Q55,90 65,105 L65,130 Z"
        fill="#FFFFFF"
        opacity="0.7"
      />
      <path
        d="M115,130 L115,105 Q125,90 135,105 L135,130 Z"
        fill="#FFFFFF"
        opacity="0.7"
      />

      {/* Decorative elements on dome */}
      <path
        d="M60,55 Q90,20 120,55"
        stroke="#FFFFFF"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M65,65 Q90,35 115,65"
        stroke="#FFFFFF"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />

      {/* Platform details */}
      <rect x="30" y="135" width="120" height="3" fill="#FFFFFF" opacity="0.3" />

      {/* Reflection pool indication */}
      <rect x="60" y="142" width="60" height="5" fill="#33CCCC" opacity="0.4" />
    </g>

    {/* Ground */}
    <line x1="5" y1="145" x2="175" y2="145" stroke="#5A5A5A" strokeWidth="2" />
  </svg>
);

export default TajMahal;
