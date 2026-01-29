import React from 'react';

interface ZostelHostelProps {
  width?: number;
  height?: number;
  className?: string;
  variant?: 'day' | 'night';
  animated?: boolean;
}

/**
 * ZostelHostel - Stylized mountain hostel building
 * A-frame cabin style with Zostel orange accents
 * Windows glow at night
 */
export const ZostelHostel: React.FC<ZostelHostelProps> = ({
  width = 200,
  height = 150,
  className = '',
  variant = 'day',
  animated = false,
}) => {
  const isNight = variant === 'night';

  // Colors
  const roofColor = '#5C4033'; // Dark wood
  const wallColor = isNight ? '#3a3a3a' : '#F5DEB3'; // Wheat/beige for walls
  const windowGlow = isNight ? '#FFAA44' : '#87CEEB'; // Warm glow at night, sky reflection in day
  const doorColor = '#f15824'; // Zostel orange
  const trimColor = '#f15824'; // Orange trim
  const foundationColor = '#6B5B4D';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && isNight && (
        <style>
          {`
            @keyframes window-flicker {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.85; }
            }
            @keyframes smoke-rise {
              0% { transform: translateY(0) scale(1); opacity: 0.6; }
              100% { transform: translateY(-20px) scale(1.5); opacity: 0; }
            }
            .window-glow { animation: window-flicker 3s ease-in-out infinite; }
            .smoke { animation: smoke-rise 4s ease-out infinite; }
          `}
        </style>
      )}

      {/* Foundation/Platform */}
      <rect x="20" y="130" width="160" height="10" fill={foundationColor} rx="2" />

      {/* Main Building Body */}
      <rect x="40" y="70" width="120" height="60" fill={wallColor} />

      {/* A-Frame Roof */}
      <polygon points="100,15 25,70 175,70" fill={roofColor} />

      {/* Roof trim */}
      <polygon points="100,15 25,70 30,70 100,22 170,70 175,70" fill={trimColor} opacity="0.8" />

      {/* Chimney */}
      <rect x="130" y="25" width="15" height="30" fill={roofColor} />
      <rect x="128" y="22" width="19" height="5" fill={foundationColor} />

      {/* Chimney smoke (night only) */}
      {isNight && animated && (
        <g>
          <circle className="smoke" cx="137" cy="18" r="4" fill="#888" style={{ animationDelay: '0s' }} />
          <circle className="smoke" cx="140" cy="15" r="3" fill="#999" style={{ animationDelay: '1s' }} />
          <circle className="smoke" cx="135" cy="12" r="3.5" fill="#777" style={{ animationDelay: '2s' }} />
        </g>
      )}

      {/* Windows Row 1 (Upper - in roof area) */}
      <g className={animated && isNight ? 'window-glow' : ''}>
        {/* Triangular attic window */}
        <polygon points="100,35 85,55 115,55" fill={windowGlow} />
        <polygon points="100,38 88,53 112,53" fill="none" stroke="#333" strokeWidth="1" />
      </g>

      {/* Windows Row 2 */}
      <g className={animated && isNight ? 'window-glow' : ''}>
        <rect x="50" y="80" width="25" height="20" fill={windowGlow} rx="1" />
        <line x1="62.5" y1="80" x2="62.5" y2="100" stroke="#333" strokeWidth="2" />
        <line x1="50" y1="90" x2="75" y2="90" stroke="#333" strokeWidth="2" />

        <rect x="125" y="80" width="25" height="20" fill={windowGlow} rx="1" />
        <line x1="137.5" y1="80" x2="137.5" y2="100" stroke="#333" strokeWidth="2" />
        <line x1="125" y1="90" x2="150" y2="90" stroke="#333" strokeWidth="2" />
      </g>

      {/* Main Door */}
      <rect x="85" y="95" width="30" height="35" fill={doorColor} rx="2" />
      <circle cx="108" cy="115" r="2" fill="#FFD700" /> {/* Door handle */}

      {/* Zostel Sign above door */}
      <rect x="78" y="85" width="44" height="8" fill={trimColor} rx="1" />
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fill="white"
        fontSize="6"
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
      >
        ZOSTEL
      </text>

      {/* Porch lights (night only) */}
      {isNight && (
        <g>
          <circle cx="75" cy="95" r="3" fill="#FFAA44" opacity="0.9" />
          <circle cx="75" cy="95" r="6" fill="#FFAA44" opacity="0.3" />
          <circle cx="125" cy="95" r="3" fill="#FFAA44" opacity="0.9" />
          <circle cx="125" cy="95" r="6" fill="#FFAA44" opacity="0.3" />
        </g>
      )}

      {/* Side decoration - wooden beams */}
      <line x1="40" y1="70" x2="40" y2="130" stroke={roofColor} strokeWidth="4" />
      <line x1="160" y1="70" x2="160" y2="130" stroke={roofColor} strokeWidth="4" />

      {/* Roof edge detail */}
      <line x1="25" y1="70" x2="175" y2="70" stroke={foundationColor} strokeWidth="3" />

      {/* Small decorative plants */}
      <g fill="#228B22">
        <ellipse cx="30" cy="128" rx="8" ry="5" />
        <ellipse cx="170" cy="128" rx="8" ry="5" />
      </g>
    </svg>
  );
};

export default ZostelHostel;
