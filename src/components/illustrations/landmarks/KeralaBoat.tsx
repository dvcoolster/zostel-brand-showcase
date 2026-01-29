import React from 'react';

interface LandmarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Kerala Boat - Snake boat (Vallam Kali) with rowers
 * Brand Manual Page 37
 */
export const KeralaBoat: React.FC<LandmarkProps> = ({
  size = 150,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.5}
    viewBox="0 0 180 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes boat-rock {
            0%, 100% { transform: rotate(0deg) translateY(0); }
            25% { transform: rotate(1deg) translateY(-2px); }
            75% { transform: rotate(-1deg) translateY(2px); }
          }
          @keyframes row-motion {
            0%, 100% { transform: rotate(-20deg); }
            50% { transform: rotate(20deg); }
          }
          .boat-body { animation: boat-rock 3s ease-in-out infinite; transform-origin: 90px 60px; }
          .oar-1 { animation: row-motion 1s ease-in-out infinite; transform-origin: 40px 45px; }
          .oar-2 { animation: row-motion 1s ease-in-out 0.2s infinite; transform-origin: 70px 45px; }
          .oar-3 { animation: row-motion 1s ease-in-out 0.4s infinite; transform-origin: 100px 45px; }
          .oar-4 { animation: row-motion 1s ease-in-out 0.6s infinite; transform-origin: 130px 45px; }
        `}
      </style>
    )}

    {/* Water waves */}
    <path
      d="M0,75 Q15,70 30,75 Q45,80 60,75 Q75,70 90,75 Q105,80 120,75 Q135,70 150,75 Q165,80 180,75"
      stroke="#33CCCC"
      strokeWidth="2"
      fill="none"
      opacity="0.5"
    />
    <path
      d="M0,82 Q20,77 40,82 Q60,87 80,82 Q100,77 120,82 Q140,87 160,82 Q180,77 180,82"
      stroke="#33CCCC"
      strokeWidth="2"
      fill="none"
      opacity="0.3"
    />

    <g className={animated ? 'boat-body' : ''}>
      {/* Snake boat hull - long curved shape */}
      <path
        d="M5,60 Q10,70 30,65 L150,65 Q170,70 175,55 Q170,50 160,52 L20,52 Q10,50 5,60"
        fill="#FFAA00"
      />

      {/* Boat deck */}
      <rect x="25" y="48" width="130" height="8" fill="#FFAA00" />

      {/* Snake head at front */}
      <path
        d="M5,60 Q0,55 5,48 Q10,42 15,45 Q12,52 5,60"
        fill="#FFAA00"
      />
      {/* Snake eye */}
      <circle cx="8" cy="50" r="2" fill="#2b2b2a" />

      {/* Decorative pattern on boat */}
      <line x1="30" y1="52" x2="30" y2="65" stroke="#f15824" strokeWidth="2" />
      <line x1="60" y1="52" x2="60" y2="65" stroke="#f15824" strokeWidth="2" />
      <line x1="90" y1="52" x2="90" y2="65" stroke="#f15824" strokeWidth="2" />
      <line x1="120" y1="52" x2="120" y2="65" stroke="#f15824" strokeWidth="2" />
      <line x1="150" y1="52" x2="150" y2="65" stroke="#f15824" strokeWidth="2" />

      {/* Rowers - cyan colored */}
      {/* Rower 1 */}
      <circle cx="40" cy="38" r="6" fill="#33CCCC" />
      <rect x="37" y="44" width="6" height="10" fill="#33CCCC" />

      {/* Rower 2 */}
      <circle cx="70" cy="38" r="6" fill="#33CCCC" />
      <rect x="67" y="44" width="6" height="10" fill="#33CCCC" />

      {/* Rower 3 */}
      <circle cx="100" cy="38" r="6" fill="#33CCCC" />
      <rect x="97" y="44" width="6" height="10" fill="#33CCCC" />

      {/* Rower 4 */}
      <circle cx="130" cy="38" r="6" fill="#33CCCC" />
      <rect x="127" y="44" width="6" height="10" fill="#33CCCC" />

      {/* Oars */}
      <line className={animated ? 'oar-1' : ''} x1="40" y1="45" x2="25" y2="75" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
      <line className={animated ? 'oar-2' : ''} x1="70" y1="45" x2="55" y2="75" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
      <line className={animated ? 'oar-3' : ''} x1="100" y1="45" x2="85" y2="75" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
      <line className={animated ? 'oar-4' : ''} x1="130" y1="45" x2="115" y2="75" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />

      {/* Oar blades */}
      <ellipse className={animated ? 'oar-1' : ''} cx="23" cy="78" rx="5" ry="8" fill="#8B4513" transform="rotate(-20 23 78)" />
      <ellipse className={animated ? 'oar-2' : ''} cx="53" cy="78" rx="5" ry="8" fill="#8B4513" transform="rotate(-20 53 78)" />
      <ellipse className={animated ? 'oar-3' : ''} cx="83" cy="78" rx="5" ry="8" fill="#8B4513" transform="rotate(-20 83 78)" />
      <ellipse className={animated ? 'oar-4' : ''} cx="113" cy="78" rx="5" ry="8" fill="#8B4513" transform="rotate(-20 113 78)" />

      {/* Tail decoration */}
      <path
        d="M160,52 Q168,45 175,48 Q178,52 175,55"
        fill="#FFAA00"
      />
      <path
        d="M165,50 Q172,42 178,45"
        stroke="#f15824"
        strokeWidth="2"
        fill="none"
      />
    </g>
  </svg>
);

export default KeralaBoat;
