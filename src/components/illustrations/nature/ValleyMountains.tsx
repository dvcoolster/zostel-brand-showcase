import React from 'react';

interface NatureProps {
  size?: number;
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Valley Mountains - Overlapping triangular peaks with small trees
 * Brand Manual Page 34
 */
export const ValleyMountains: React.FC<NatureProps> = ({
  width = 300,
  height = 150,
  className = '',
  animated = false,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 300 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes mountain-appear {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .mountain-back { animation: mountain-appear 0.5s ease-out forwards; }
          .mountain-mid { animation: mountain-appear 0.5s ease-out 0.2s forwards; opacity: 0; }
          .mountain-front { animation: mountain-appear 0.5s ease-out 0.4s forwards; opacity: 0; }
          .valley-trees { animation: mountain-appear 0.5s ease-out 0.6s forwards; opacity: 0; }
        `}
      </style>
    )}

    {/* Sky gradient suggestion */}
    <rect x="0" y="0" width="300" height="150" fill="#33CCCC" opacity="0.1" />

    {/* Back mountains - teal/cyan */}
    <g className={animated ? 'mountain-back' : ''}>
      <polygon points="0,150 60,50 120,150" fill="#33CCCC" opacity="0.6" />
      <polygon points="80,150 150,40 220,150" fill="#33CCCC" opacity="0.5" />
      <polygon points="180,150 250,60 300,150" fill="#33CCCC" opacity="0.6" />
    </g>

    {/* Middle mountains - lime green */}
    <g className={animated ? 'mountain-mid' : ''}>
      <polygon points="20,150 90,70 160,150" fill="#99DD00" opacity="0.8" />
      <polygon points="140,150 210,55 280,150" fill="#99DD00" opacity="0.7" />
    </g>

    {/* Front mountains - deep green */}
    <g className={animated ? 'mountain-front' : ''}>
      <polygon points="-20,150 50,85 120,150" fill="#00AA77" />
      <polygon points="100,150 170,75 240,150" fill="#00AA77" />
      <polygon points="200,150 260,90 320,150" fill="#00AA77" />

      {/* Snow caps */}
      <polygon points="50,85 45,95 55,95" fill="#FFFFFF" />
      <polygon points="170,75 163,88 177,88" fill="#FFFFFF" />
      <polygon points="260,90 254,100 266,100" fill="#FFFFFF" />
    </g>

    {/* Valley floor */}
    <rect x="0" y="140" width="300" height="10" fill="#CCFF00" opacity="0.5" />

    {/* Small trees in valley */}
    <g className={animated ? 'valley-trees' : ''}>
      {/* Tree cluster 1 */}
      <polygon points="30,140 35,128 40,140" fill="#00AA77" />
      <polygon points="40,140 46,125 52,140" fill="#00AA77" />
      <polygon points="50,140 54,130 58,140" fill="#00AA77" />

      {/* Tree cluster 2 */}
      <polygon points="130,140 136,125 142,140" fill="#00AA77" />
      <polygon points="140,140 148,118 156,140" fill="#00AA77" />
      <polygon points="155,140 160,128 165,140" fill="#00AA77" />

      {/* Tree cluster 3 */}
      <polygon points="230,140 235,130 240,140" fill="#00AA77" />
      <polygon points="245,140 252,122 259,140" fill="#00AA77" />
      <polygon points="260,140 265,132 270,140" fill="#00AA77" />
    </g>

    {/* Sun/light effect */}
    <circle cx="250" cy="30" r="15" fill="#CCFF00" opacity="0.4" />
    <circle cx="250" cy="30" r="10" fill="#CCFF00" opacity="0.6" />
  </svg>
);

export default ValleyMountains;
