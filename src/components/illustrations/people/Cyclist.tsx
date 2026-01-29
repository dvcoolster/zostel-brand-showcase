import React from 'react';

interface PeopleProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Cyclist - Person on bicycle with backpack
 * Brand Manual Page 36
 */
export const Cyclist: React.FC<PeopleProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.85}
    viewBox="0 0 140 120"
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
          @keyframes pedal-move {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(180deg); }
          }
          .wheel { animation: wheel-spin 1s linear infinite; }
          .wheel-left { transform-origin: 30px 85px; }
          .wheel-right { transform-origin: 110px 85px; }
        `}
      </style>
    )}

    {/* Back wheel */}
    <g className={animated ? 'wheel wheel-left' : ''}>
      <circle cx="30" cy="85" r="22" stroke="#0066CC" strokeWidth="4" fill="none" />
      <circle cx="30" cy="85" r="3" fill="#0066CC" />
      {/* Spokes */}
      <line x1="30" y1="63" x2="30" y2="107" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="8" y1="85" x2="52" y2="85" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="14" y1="69" x2="46" y2="101" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="46" y1="69" x2="14" y2="101" stroke="#0066CC" strokeWidth="1.5" />
    </g>

    {/* Front wheel */}
    <g className={animated ? 'wheel wheel-right' : ''}>
      <circle cx="110" cy="85" r="22" stroke="#0066CC" strokeWidth="4" fill="none" />
      <circle cx="110" cy="85" r="3" fill="#0066CC" />
      {/* Spokes */}
      <line x1="110" y1="63" x2="110" y2="107" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="88" y1="85" x2="132" y2="85" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="94" y1="69" x2="126" y2="101" stroke="#0066CC" strokeWidth="1.5" />
      <line x1="126" y1="69" x2="94" y2="101" stroke="#0066CC" strokeWidth="1.5" />
    </g>

    {/* Frame */}
    <path
      d="M30,85 L60,55 L110,85 M60,55 L60,75 M30,85 L60,75 L110,85"
      stroke="#0066CC"
      strokeWidth="3"
      fill="none"
    />

    {/* Handlebars */}
    <path
      d="M105,50 L115,55 M105,50 L95,45"
      stroke="#0066CC"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Seat */}
    <ellipse cx="60" cy="52" rx="8" ry="3" fill="#2b2b2a" />

    {/* Pedals and crank */}
    <circle cx="60" cy="75" r="8" stroke="#0066CC" strokeWidth="2" fill="none" />
    <line x1="52" y1="75" x2="68" y2="75" stroke="#0066CC" strokeWidth="3" />

    {/* Rider body - black silhouette */}
    <circle cx="70" cy="25" r="10" fill="#2b2b2a" /> {/* Head */}

    {/* Torso leaning forward */}
    <path
      d="M65,35 Q60,45 60,52"
      stroke="#2b2b2a"
      strokeWidth="8"
      strokeLinecap="round"
      fill="none"
    />

    {/* Arms reaching to handlebars */}
    <path
      d="M68,40 Q85,42 100,48"
      stroke="#2b2b2a"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Legs on pedals */}
    <path
      d="M60,52 Q55,65 52,75"
      stroke="#2b2b2a"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M60,52 Q65,65 68,75"
      stroke="#2b2b2a"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />

    {/* Backpack - orange */}
    <rect x="55" y="30" width="15" height="20" rx="3" fill="#f15824" />
    <line x1="58" y1="35" x2="67" y2="35" stroke="#FFFFFF" strokeWidth="1.5" />
    <line x1="58" y1="40" x2="67" y2="40" stroke="#FFFFFF" strokeWidth="1.5" />

    {/* Helmet */}
    <ellipse cx="70" cy="20" rx="12" ry="8" fill="#0066CC" />
  </svg>
);

export default Cyclist;
