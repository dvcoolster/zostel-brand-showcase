import React from 'react';

interface ZostelWordmarkProps {
  height?: number;
  color?: string;
  className?: string;
  spaced?: boolean; // Whether to show "Z O S T E L" with spaces
}

/**
 * Zostel Wordmark - Clean geometric sans-serif typography
 * Uses SVG text for consistent rendering across platforms
 */
export const ZostelWordmark: React.FC<ZostelWordmarkProps> = ({
  height = 24,
  color = '#2b2b2a',
  className = '',
  spaced = false,
}) => {
  const text = spaced ? 'Z O S T E L' : 'ZOSTEL';
  const width = spaced ? height * 8 : height * 4;

  return (
    <svg
      width={width}
      height={height}
      viewBox={spaced ? "0 0 200 25" : "0 0 100 25"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Zostel"
    >
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={color}
        fontFamily="'Futura', 'Gotham', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="500"
        fontSize="20"
        letterSpacing={spaced ? "0.25em" : "0.1em"}
      >
        {text}
      </text>
    </svg>
  );
};

/**
 * ZostelWordmarkText - For use with custom fonts loaded in CSS
 * Use this when you have Futura/Gotham fonts available
 */
export const ZostelWordmarkText: React.FC<{
  className?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  spaced?: boolean;
}> = ({
  className = '',
  color = '#2b2b2a',
  size = 'md',
  spaced = false,
}) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-3xl',
  };

  return (
    <span
      className={`font-medium tracking-wider whitespace-nowrap ${sizeClasses[size]} ${className}`}
      style={{
        color,
        fontFamily: "'Futura', 'Gotham', 'Helvetica Neue', Arial, sans-serif",
        letterSpacing: spaced ? '0.25em' : '0.15em',
      }}
    >
      {spaced ? 'Z O S T E L' : 'ZOSTEL'}
    </span>
  );
};

export default ZostelWordmark;
