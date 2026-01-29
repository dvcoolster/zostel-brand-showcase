import React from 'react';

interface AnimalProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Owl - Stylized owl face with striped eyes
 * Brand Manual Page 33
 */
export const Owl: React.FC<AnimalProps> = ({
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
          @keyframes owl-blink {
            0%, 90%, 100% { transform: scaleY(1); }
            95% { transform: scaleY(0.1); }
          }
          @keyframes owl-sway {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(3deg); }
            75% { transform: rotate(-3deg); }
          }
          .owl-eyes { animation: owl-blink 4s ease-in-out infinite; transform-origin: center; }
          .owl-body { animation: owl-sway 3s ease-in-out infinite; transform-origin: 50px 90px; }
        `}
      </style>
    )}

    <g className={animated ? 'owl-body' : ''}>
      {/* Body - yellow */}
      <ellipse cx="50" cy="60" rx="35" ry="35" fill="#FFAA00" />

      {/* Ear tufts */}
      <polygon points="25,25 20,10 35,30" fill="#FFAA00" />
      <polygon points="75,25 80,10 65,30" fill="#FFAA00" />

      {/* Face disc - lighter */}
      <ellipse cx="50" cy="45" rx="28" ry="25" fill="#FFC233" />

      {/* Eyes with stripes */}
      <g className={animated ? 'owl-eyes' : ''}>
        {/* Left eye */}
        <circle cx="35" cy="42" r="12" fill="#FFFFFF" />
        <circle cx="35" cy="42" r="8" fill="#2b2b2a" />
        <circle cx="37" cy="40" r="2" fill="#FFFFFF" />

        {/* Left eye stripes */}
        <line x1="25" y1="35" x2="28" y2="38" stroke="#2b2b2a" strokeWidth="2" />
        <line x1="24" y1="42" x2="27" y2="42" stroke="#2b2b2a" strokeWidth="2" />
        <line x1="25" y1="49" x2="28" y2="46" stroke="#2b2b2a" strokeWidth="2" />

        {/* Right eye */}
        <circle cx="65" cy="42" r="12" fill="#FFFFFF" />
        <circle cx="65" cy="42" r="8" fill="#2b2b2a" />
        <circle cx="67" cy="40" r="2" fill="#FFFFFF" />

        {/* Right eye stripes */}
        <line x1="75" y1="35" x2="72" y2="38" stroke="#2b2b2a" strokeWidth="2" />
        <line x1="76" y1="42" x2="73" y2="42" stroke="#2b2b2a" strokeWidth="2" />
        <line x1="75" y1="49" x2="72" y2="46" stroke="#2b2b2a" strokeWidth="2" />
      </g>

      {/* Beak */}
      <polygon points="50,50 45,58 50,65 55,58" fill="#FF6600" />

      {/* Chest feathers pattern */}
      <ellipse cx="50" cy="75" rx="20" ry="15" fill="#FFC233" />
      <path
        d="M40,68 Q50,72 60,68"
        stroke="#2b2b2a"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M38,75 Q50,80 62,75"
        stroke="#2b2b2a"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M42,82 Q50,86 58,82"
        stroke="#2b2b2a"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Feet */}
      <ellipse cx="40" cy="93" rx="8" ry="4" fill="#FF6600" />
      <ellipse cx="60" cy="93" rx="8" ry="4" fill="#FF6600" />

      {/* Talons */}
      <line x1="35" y1="95" x2="33" y2="98" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="96" x2="40" y2="99" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="95" x2="47" y2="98" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />

      <line x1="55" y1="95" x2="53" y2="98" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="60" y1="96" x2="60" y2="99" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="65" y1="95" x2="67" y2="98" stroke="#2b2b2a" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

export default Owl;
