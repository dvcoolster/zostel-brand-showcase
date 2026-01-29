import React from 'react';

interface TreeProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Dotted Tree - Yellow circle filled with scattered dots pattern
 * Brand Manual Page 32
 */
export const DottedTree: React.FC<TreeProps> = ({
  size = 100,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes dots-twinkle {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          .tree-dots circle:nth-child(odd) { animation: dots-twinkle 2s ease-in-out infinite; }
          .tree-dots circle:nth-child(even) { animation: dots-twinkle 2s ease-in-out 0.5s infinite; }
        `}
      </style>
    )}
    {/* Yellow circle background */}
    <circle cx="50" cy="45" r="40" fill="#FFAA00" />

    {/* Trunk */}
    <rect x="47" y="75" width="6" height="25" fill="#2b2b2a" />

    {/* Scattered dots pattern */}
    <g className={animated ? 'tree-dots' : ''}>
      {/* Row 1 - top */}
      <circle cx="50" cy="15" r="2.5" fill="#2b2b2a" />
      <circle cx="40" cy="18" r="2" fill="#2b2b2a" />
      <circle cx="60" cy="18" r="2" fill="#2b2b2a" />

      {/* Row 2 */}
      <circle cx="35" cy="25" r="2.5" fill="#2b2b2a" />
      <circle cx="50" cy="25" r="2" fill="#2b2b2a" />
      <circle cx="65" cy="25" r="2.5" fill="#2b2b2a" />
      <circle cx="45" cy="22" r="1.5" fill="#2b2b2a" />
      <circle cx="55" cy="22" r="1.5" fill="#2b2b2a" />

      {/* Row 3 */}
      <circle cx="25" cy="32" r="2" fill="#2b2b2a" />
      <circle cx="40" cy="32" r="2.5" fill="#2b2b2a" />
      <circle cx="55" cy="32" r="2" fill="#2b2b2a" />
      <circle cx="70" cy="32" r="2" fill="#2b2b2a" />
      <circle cx="32" cy="30" r="1.5" fill="#2b2b2a" />
      <circle cx="62" cy="30" r="1.5" fill="#2b2b2a" />

      {/* Row 4 */}
      <circle cx="20" cy="40" r="2.5" fill="#2b2b2a" />
      <circle cx="35" cy="40" r="2" fill="#2b2b2a" />
      <circle cx="50" cy="40" r="2.5" fill="#2b2b2a" />
      <circle cx="65" cy="40" r="2" fill="#2b2b2a" />
      <circle cx="78" cy="40" r="2" fill="#2b2b2a" />
      <circle cx="28" cy="38" r="1.5" fill="#2b2b2a" />
      <circle cx="42" cy="42" r="1.5" fill="#2b2b2a" />
      <circle cx="58" cy="42" r="1.5" fill="#2b2b2a" />
      <circle cx="72" cy="38" r="1.5" fill="#2b2b2a" />

      {/* Row 5 */}
      <circle cx="18" cy="50" r="2" fill="#2b2b2a" />
      <circle cx="32" cy="50" r="2.5" fill="#2b2b2a" />
      <circle cx="45" cy="50" r="2" fill="#2b2b2a" />
      <circle cx="55" cy="50" r="2" fill="#2b2b2a" />
      <circle cx="68" cy="50" r="2.5" fill="#2b2b2a" />
      <circle cx="80" cy="50" r="2" fill="#2b2b2a" />
      <circle cx="25" cy="48" r="1.5" fill="#2b2b2a" />
      <circle cx="50" cy="52" r="1.5" fill="#2b2b2a" />
      <circle cx="75" cy="48" r="1.5" fill="#2b2b2a" />

      {/* Row 6 */}
      <circle cx="22" cy="58" r="2" fill="#2b2b2a" />
      <circle cx="38" cy="58" r="2.5" fill="#2b2b2a" />
      <circle cx="55" cy="58" r="2" fill="#2b2b2a" />
      <circle cx="72" cy="58" r="2" fill="#2b2b2a" />
      <circle cx="30" cy="60" r="1.5" fill="#2b2b2a" />
      <circle cx="62" cy="60" r="1.5" fill="#2b2b2a" />

      {/* Row 7 */}
      <circle cx="28" cy="68" r="2" fill="#2b2b2a" />
      <circle cx="45" cy="68" r="2.5" fill="#2b2b2a" />
      <circle cx="62" cy="68" r="2" fill="#2b2b2a" />
      <circle cx="35" cy="70" r="1.5" fill="#2b2b2a" />
      <circle cx="55" cy="70" r="1.5" fill="#2b2b2a" />

      {/* Row 8 - bottom */}
      <circle cx="40" cy="76" r="2" fill="#2b2b2a" />
      <circle cx="60" cy="76" r="2" fill="#2b2b2a" />
    </g>
  </svg>
);

export default DottedTree;
