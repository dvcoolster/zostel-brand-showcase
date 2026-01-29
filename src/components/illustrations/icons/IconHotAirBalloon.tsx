import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Hot Air Balloon - Balloon with basket with thick border
 * Brand Manual Page 38
 */
export const IconHotAirBalloon: React.FC<IconProps> = ({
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
          @keyframes balloon-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
          }
          .icon-balloon { animation: balloon-float 3s ease-in-out infinite; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-balloon' : ''} stroke="#33CCCC" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Balloon envelope */}
      <path d="M30,5 Q50,5 50,28 Q50,42 30,45 Q10,42 10,28 Q10,5 30,5" />

      {/* Balloon segments */}
      <path d="M30,5 Q35,20 30,45" strokeWidth="2" />
      <path d="M30,5 Q25,20 30,45" strokeWidth="2" />
      <path d="M18,10 Q20,25 22,42" strokeWidth="2" />
      <path d="M42,10 Q40,25 38,42" strokeWidth="2" />

      {/* Ropes */}
      <line x1="22" y1="43" x2="22" y2="50" strokeWidth="2" />
      <line x1="38" y1="43" x2="38" y2="50" strokeWidth="2" />

      {/* Basket */}
      <rect x="18" y="50" width="24" height="8" rx="2" />

      {/* Basket detail */}
      <line x1="22" y1="50" x2="22" y2="58" strokeWidth="1.5" />
      <line x1="30" y1="50" x2="30" y2="58" strokeWidth="1.5" />
      <line x1="38" y1="50" x2="38" y2="58" strokeWidth="1.5" />
    </g>
  </svg>
);

export default IconHotAirBalloon;
