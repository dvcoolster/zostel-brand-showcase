import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Deer - Deer head with antlers with thick border
 * Brand Manual Page 38
 */
export const IconDeer: React.FC<IconProps> = ({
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
          @keyframes deer-nod {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(3deg); }
          }
          .icon-deer { animation: deer-nod 2s ease-in-out infinite; transform-origin: 30px 45px; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-deer' : ''} stroke="#f15824" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Head */}
      <ellipse cx="30" cy="42" rx="12" ry="15" />

      {/* Snout */}
      <ellipse cx="30" cy="52" rx="6" ry="5" strokeWidth="2.5" />

      {/* Eyes */}
      <circle cx="24" cy="38" r="2" fill="#f15824" />
      <circle cx="36" cy="38" r="2" fill="#f15824" />

      {/* Ears */}
      <path d="M18,32 Q12,28 15,22" strokeWidth="2.5" />
      <path d="M42,32 Q48,28 45,22" strokeWidth="2.5" />

      {/* Left antler */}
      <path d="M20,28 L15,15 L10,18" strokeWidth="3" />
      <path d="M15,15 L12,8" strokeWidth="2.5" />
      <path d="M15,15 L18,10" strokeWidth="2.5" />
      <path d="M17,20 L8,22" strokeWidth="2.5" />

      {/* Right antler */}
      <path d="M40,28 L45,15 L50,18" strokeWidth="3" />
      <path d="M45,15 L48,8" strokeWidth="2.5" />
      <path d="M45,15 L42,10" strokeWidth="2.5" />
      <path d="M43,20 L52,22" strokeWidth="2.5" />

      {/* Nose */}
      <circle cx="30" cy="53" r="2" fill="#f15824" />
    </g>
  </svg>
);

export default IconDeer;
