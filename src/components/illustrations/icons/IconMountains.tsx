import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Icon Mountains - Twin peaks outline with thick border
 * Brand Manual Page 38
 */
export const IconMountains: React.FC<IconProps> = ({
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
          @keyframes icon-pop {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .icon-mountains { animation: icon-pop 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-mountains' : ''}>
      {/* Mountain peaks - outline style */}
      <path
        d="M5,50 L20,20 L30,35 L40,15 L55,50 Z"
        stroke="#33CCCC"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Snow caps */}
      <path
        d="M18,24 L20,20 L22,24"
        stroke="#33CCCC"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M37,20 L40,15 L43,20"
        stroke="#33CCCC"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  </svg>
);

/**
 * Icon Mountains Filled - Twin peaks with snow caps filled
 * Brand Manual Page 38
 */
export const IconMountainsFilled: React.FC<IconProps> = ({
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
          @keyframes icon-pop {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .icon-mountains-filled { animation: icon-pop 2s ease-in-out infinite; transform-origin: center; }
        `}
      </style>
    )}

    <g className={animated ? 'icon-mountains-filled' : ''}>
      {/* Back mountain */}
      <polygon points="5,50 20,20 35,50" fill="#5A5A5A" />

      {/* Front mountain */}
      <polygon points="25,50 40,15 55,50" fill="#33CCCC" />

      {/* Snow caps */}
      <polygon points="20,20 15,30 25,30" fill="#FFFFFF" />
      <polygon points="40,15 33,28 47,28" fill="#FFFFFF" />
    </g>
  </svg>
);

export default IconMountains;
