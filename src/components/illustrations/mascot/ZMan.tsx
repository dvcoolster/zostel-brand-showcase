import React from 'react';

interface MascotProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Z-Man Mascot - Blue superhero with yellow Z emblem
 * Brand Manual Page 36
 */
export const ZMan: React.FC<MascotProps> = ({
  size = 150,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 1.2}
    viewBox="0 0 120 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes fly {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(2deg); }
          }
          @keyframes cape-flow {
            0%, 100% { d: path('M45,45 Q30,80 35,120 Q50,115 55,90'); }
            50% { d: path('M45,45 Q25,85 30,125 Q45,120 55,90'); }
          }
          .zman-body { animation: fly 2s ease-in-out infinite; }
          .cape { animation: cape-flow 1.5s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'zman-body' : ''}>
      {/* Cape flowing behind */}
      <path
        className={animated ? 'cape' : ''}
        d="M45,45 Q30,80 35,120 Q50,115 55,90"
        fill="#0066CC"
      />
      <path
        d="M75,45 Q90,80 85,120 Q70,115 65,90"
        fill="#0066CC"
      />

      {/* Head with mask */}
      <circle cx="60" cy="28" r="20" fill="#E8B89D" /> {/* Skin tone */}

      {/* Mask - blue */}
      <path
        d="M40,22 Q60,15 80,22 L80,32 Q60,28 40,32 Z"
        fill="#0066CC"
      />

      {/* Mask eye holes */}
      <ellipse cx="50" cy="26" rx="6" ry="4" fill="#FFFFFF" />
      <ellipse cx="70" cy="26" rx="6" ry="4" fill="#FFFFFF" />

      {/* Eyes */}
      <ellipse cx="50" cy="26" rx="3" ry="3" fill="#2b2b2a" />
      <ellipse cx="70" cy="26" rx="3" ry="3" fill="#2b2b2a" />

      {/* Determined expression */}
      <path
        d="M52,38 Q60,42 68,38"
        stroke="#2b2b2a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Chin/jaw */}
      <path
        d="M45,35 Q60,48 75,35"
        fill="#E8B89D"
      />

      {/* Body - blue suit */}
      <path
        d="M45,45 L45,95 Q60,100 75,95 L75,45 Q60,40 45,45"
        fill="#0066CC"
      />

      {/* Yellow Z emblem on chest */}
      <ellipse cx="60" cy="65" rx="15" ry="18" fill="#FFAA00" />
      <text
        x="60"
        y="73"
        textAnchor="middle"
        fontSize="28"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
        fill="#0066CC"
      >
        Z
      </text>

      {/* Belt */}
      <rect x="45" y="90" width="30" height="6" fill="#FFAA00" />
      <rect x="56" y="88" width="8" height="10" rx="2" fill="#FFAA00" />

      {/* Arms */}
      {/* Right arm - fist forward (flying pose) */}
      <path
        d="M75,50 Q95,45 105,35"
        stroke="#0066CC"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right glove/fist */}
      <circle cx="108" cy="32" r="8" fill="#FFAA00" />

      {/* Left arm - back */}
      <path
        d="M45,55 Q30,65 25,80"
        stroke="#0066CC"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left glove */}
      <circle cx="23" cy="83" r="7" fill="#FFAA00" />

      {/* Legs */}
      {/* Right leg */}
      <path
        d="M65,95 Q70,115 75,135"
        stroke="#0066CC"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left leg */}
      <path
        d="M55,95 Q50,115 45,135"
        stroke="#0066CC"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />

      {/* Boots - yellow */}
      <ellipse cx="77" cy="140" rx="10" ry="6" fill="#FFAA00" />
      <ellipse cx="43" cy="140" rx="10" ry="6" fill="#FFAA00" />

      {/* Boot tops */}
      <rect x="70" y="128" width="14" height="8" rx="2" fill="#FFAA00" />
      <rect x="36" y="128" width="14" height="8" rx="2" fill="#FFAA00" />

      {/* Speed lines behind */}
      <line x1="15" y1="60" x2="5" y2="60" stroke="#99DDFF" strokeWidth="2" opacity="0.6" />
      <line x1="18" y1="70" x2="3" y2="70" stroke="#99DDFF" strokeWidth="2" opacity="0.5" />
      <line x1="15" y1="80" x2="8" y2="80" stroke="#99DDFF" strokeWidth="2" opacity="0.4" />
    </g>
  </svg>
);

export default ZMan;
