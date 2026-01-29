import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  color?: string;
  animated?: boolean;
}

/**
 * Pine Tree - Geometric triangular tree
 * Inspired by Zostel brand manual tree illustrations
 */
export const PineTree: React.FC<TreeProps> = ({
  size = 80,
  className = '',
  color = '#00AA77',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes tree-sway {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(2deg); }
            75% { transform: rotate(-2deg); }
          }
          .tree-top { animation: tree-sway 4s ease-in-out infinite; transform-origin: bottom center; }
        `}
      </style>
    )}
    <g className={animated ? 'tree-top' : ''}>
      {/* Layered triangles */}
      <polygon points="30,5 45,30 15,30" fill={color} />
      <polygon points="30,20 50,50 10,50" fill={color} opacity="0.9" />
      <polygon points="30,38 55,70 5,70" fill={color} opacity="0.8" />
    </g>
    {/* Trunk */}
    <rect x="25" y="65" width="10" height="15" fill="#8B4513" />
  </svg>
);

/**
 * Leaf Tree - Circular canopy tree
 */
export const LeafTree: React.FC<TreeProps> = ({
  size = 80,
  className = '',
  color = '#99DD00',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes leaf-sway {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(2px); }
          }
          .leaf-canopy { animation: leaf-sway 3s ease-in-out infinite; }
        `}
      </style>
    )}
    {/* Trunk */}
    <rect x="26" y="45" width="8" height="35" fill="#8B4513" />
    {/* Canopy circles */}
    <g className={animated ? 'leaf-canopy' : ''}>
      <circle cx="30" cy="30" r="22" fill={color} />
      <circle cx="18" cy="35" r="12" fill={color} opacity="0.8" />
      <circle cx="42" cy="35" r="12" fill={color} opacity="0.8" />
      <circle cx="30" cy="18" r="10" fill={color} opacity="0.9" />
    </g>
  </svg>
);

/**
 * Bare Tree - Winter/autumn tree with branches
 */
export const BareTree: React.FC<TreeProps> = ({
  size = 80,
  className = '',
  color = '#8B4513',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Trunk */}
    <path
      d="M30,75 L30,35 M30,50 L15,35 M30,50 L45,35 M30,40 L20,25 M30,40 L40,25 M30,35 L25,20 M30,35 L35,20"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Forest - Group of geometric trees
 */
export const Forest: React.FC<{
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
}> = ({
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
          @keyframes forest-appear {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .tree-1 { animation: forest-appear 0.5s ease-out forwards; }
          .tree-2 { animation: forest-appear 0.5s ease-out 0.1s forwards; opacity: 0; }
          .tree-3 { animation: forest-appear 0.5s ease-out 0.2s forwards; opacity: 0; }
          .tree-4 { animation: forest-appear 0.5s ease-out 0.3s forwards; opacity: 0; }
          .tree-5 { animation: forest-appear 0.5s ease-out 0.4s forwards; opacity: 0; }
        `}
      </style>
    )}

    {/* Background trees */}
    <g className={animated ? 'tree-1' : ''}>
      <polygon points="40,150 60,90 80,150" fill="#00AA77" opacity="0.5" />
      <polygon points="220,150 240,95 260,150" fill="#00AA77" opacity="0.5" />
    </g>

    {/* Mid trees */}
    <g className={animated ? 'tree-2' : ''}>
      <polygon points="80,150 110,70 140,150" fill="#00AA77" opacity="0.7" />
      <polygon points="180,150 205,80 230,150" fill="#99DD00" opacity="0.7" />
    </g>

    {/* Front trees */}
    <g className={animated ? 'tree-3' : ''}>
      <polygon points="20,150 50,60 80,150" fill="#00AA77" />
    </g>
    <g className={animated ? 'tree-4' : ''}>
      <polygon points="120,150 150,50 180,150" fill="#99DD00" />
    </g>
    <g className={animated ? 'tree-5' : ''}>
      <polygon points="200,150 230,65 260,150" fill="#00AA77" />
    </g>

    {/* Ground */}
    <rect x="0" y="145" width="300" height="5" fill="#CCFF00" opacity="0.3" />
  </svg>
);

export default PineTree;
