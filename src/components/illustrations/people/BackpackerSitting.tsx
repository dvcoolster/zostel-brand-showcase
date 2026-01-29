import React from 'react';

interface BackpackerSittingProps {
  size?: number;
  className?: string;
  variant?: 'relaxed' | 'guitar' | 'phone';
  facing?: 'left' | 'right';
}

/**
 * BackpackerSitting - Person sitting by campfire
 * For night scene compositions
 */
export const BackpackerSitting: React.FC<BackpackerSittingProps> = ({
  size = 60,
  className = '',
  variant = 'relaxed',
  facing = 'right',
}) => {
  const scale = facing === 'left' ? -1 : 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scaleX(${scale})` }}
    >
      {/* Head */}
      <circle cx="30" cy="15" r="8" fill="#DEB887" /> {/* Skin tone */}

      {/* Hair */}
      <path
        d="M22,12 Q22,6 30,6 Q38,6 38,12 Q38,10 30,9 Q22,10 22,12"
        fill="#4A3728"
      />

      {/* Body - sitting pose */}
      <path
        d="M26,23 L24,35 L20,45 L26,45 L28,38 L32,38 L34,45 L40,45 L36,35 L34,23 Z"
        fill="#f15824" // Orange jacket
      />

      {/* Arms */}
      {variant === 'relaxed' && (
        <>
          {/* Arms resting on knees */}
          <path d="M24,28 L18,38 L20,40 L26,32" fill="#DEB887" />
          <path d="M36,28 L42,38 L40,40 L34,32" fill="#DEB887" />
        </>
      )}

      {variant === 'guitar' && (
        <>
          {/* Holding guitar pose */}
          <path d="M24,28 L20,35 L22,36 L28,30" fill="#DEB887" />
          <path d="M36,28 L38,38 L36,40 L32,32" fill="#DEB887" />
          {/* Guitar */}
          <ellipse cx="28" cy="40" rx="8" ry="5" fill="#8B4513" />
          <rect x="34" y="32" width="2" height="15" fill="#8B4513" />
        </>
      )}

      {variant === 'phone' && (
        <>
          {/* Looking at phone */}
          <path d="M24,28 L22,36 L24,37 L28,30" fill="#DEB887" />
          <path d="M36,28 L34,36 L36,37 L38,30" fill="#DEB887" />
          {/* Phone */}
          <rect x="29" cy="32" width="6" height="10" fill="#333" rx="1" />
          <rect x="30" cy="33" width="4" height="7" fill="#87CEEB" rx="0.5" />
        </>
      )}

      {/* Legs - seated position */}
      <path
        d="M26,45 Q24,50 20,55 L24,56 L28,50 L32,50 L36,56 L40,55 Q36,50 34,45"
        fill="#2E4A62" // Jeans color
      />

      {/* Shoes */}
      <rect x="19" y="54" width="6" height="4" fill="#333" rx="1" />
      <rect x="35" y="54" width="6" height="4" fill="#333" rx="1" />

      {/* Backpack behind (visible portion) */}
      <path
        d="M38,25 Q44,28 44,35 L42,35 L40,25 Z"
        fill="#2E8B57"
        opacity="0.8"
      />
    </svg>
  );
};

export default BackpackerSitting;
