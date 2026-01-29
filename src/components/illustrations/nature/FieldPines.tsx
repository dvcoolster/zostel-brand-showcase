import React from 'react';

interface NatureProps {
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Field Pines - Row of arrow-style pine trees
 * Brand Manual Page 33
 */
export const FieldPines: React.FC<NatureProps> = ({
  width = 250,
  height = 80,
  className = '',
  animated = false,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 250 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes pine-sway {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(2deg); }
          }
          .pine-1 { animation: pine-sway 3s ease-in-out infinite; transform-origin: 25px 75px; }
          .pine-2 { animation: pine-sway 3s ease-in-out 0.2s infinite; transform-origin: 65px 75px; }
          .pine-3 { animation: pine-sway 3s ease-in-out 0.4s infinite; transform-origin: 105px 75px; }
          .pine-4 { animation: pine-sway 3s ease-in-out 0.6s infinite; transform-origin: 145px 75px; }
          .pine-5 { animation: pine-sway 3s ease-in-out 0.8s infinite; transform-origin: 185px 75px; }
          .pine-6 { animation: pine-sway 3s ease-in-out 1s infinite; transform-origin: 225px 75px; }
        `}
      </style>
    )}

    {/* Ground line */}
    <line x1="0" y1="75" x2="250" y2="75" stroke="#99DD00" strokeWidth="3" opacity="0.5" />

    {/* Pine trees - arrow/chevron style */}
    {/* Tree 1 - small */}
    <g className={animated ? 'pine-1' : ''}>
      <polygon points="25,30 35,55 25,50 15,55" fill="#00AA77" />
      <polygon points="25,45 38,75 25,68 12,75" fill="#00AA77" />
      <rect x="23" y="68" width="4" height="7" fill="#8B4513" />
    </g>

    {/* Tree 2 - tall */}
    <g className={animated ? 'pine-2' : ''}>
      <polygon points="65,10 78,40 65,33 52,40" fill="#00AA77" />
      <polygon points="65,30 82,65 65,55 48,65" fill="#00AA77" />
      <polygon points="65,52 85,75 65,68 45,75" fill="#00AA77" />
      <rect x="62" y="68" width="6" height="7" fill="#8B4513" />
    </g>

    {/* Tree 3 - medium */}
    <g className={animated ? 'pine-3' : ''}>
      <polygon points="105,20 118,50 105,42 92,50" fill="#00AA77" />
      <polygon points="105,40 122,75 105,65 88,75" fill="#00AA77" />
      <rect x="102" y="68" width="6" height="7" fill="#8B4513" />
    </g>

    {/* Tree 4 - small */}
    <g className={animated ? 'pine-4' : ''}>
      <polygon points="145,35 155,58 145,52 135,58" fill="#00AA77" />
      <polygon points="145,50 158,75 145,68 132,75" fill="#00AA77" />
      <rect x="143" y="68" width="4" height="7" fill="#8B4513" />
    </g>

    {/* Tree 5 - tall */}
    <g className={animated ? 'pine-5' : ''}>
      <polygon points="185,8 200,42 185,33 170,42" fill="#00AA77" />
      <polygon points="185,30 205,68 185,56 165,68" fill="#00AA77" />
      <polygon points="185,55 208,75 185,68 162,75" fill="#00AA77" />
      <rect x="182" y="68" width="6" height="7" fill="#8B4513" />
    </g>

    {/* Tree 6 - medium */}
    <g className={animated ? 'pine-6' : ''}>
      <polygon points="225,25 238,52 225,45 212,52" fill="#00AA77" />
      <polygon points="225,45 242,75 225,66 208,75" fill="#00AA77" />
      <rect x="222" y="68" width="6" height="7" fill="#8B4513" />
    </g>
  </svg>
);

export default FieldPines;
