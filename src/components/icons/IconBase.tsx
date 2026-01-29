import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  title?: string;
  animated?: boolean;
  /** Background color for brand-style colored circle */
  backgroundColor?: string;
  /** Show the colored circular background (brand manual style) */
  showBackground?: boolean;
}

export const defaultIconProps: Required<Omit<IconProps, 'title' | 'animated' | 'className' | 'backgroundColor' | 'showBackground'>> = {
  size: 24,
  color: 'currentColor',
  strokeWidth: 2,
};

/**
 * Brand-approved background colors for icons
 * Based on Zostel brand manual secondary color palette (page 11)
 */
export const iconBackgroundColors = {
  // Sunny Days palette
  yellow: '#FFE566',
  amber: '#FFCC33',
  orange: '#FFAA00',

  // Waters palette
  cyan: '#66DDFF',
  lightBlue: '#99EEFF',
  skyBlue: '#00AADD',

  // Fields palette
  green: '#88DD44',
  lime: '#AAEE66',
  teal: '#00AA77',

  // Flowers palette
  pink: '#FFAACC',
  magenta: '#FF77AA',
  coral: '#FF8899',

  // Valleys palette
  purple: '#CC99DD',
  lavender: '#DDAAEE',
  violet: '#9966CC',

  // Beiges
  beige: '#F0EDDE',
  cream: '#FFF8E7',

  // Brand primary
  zostelOrange: '#f15824',
  steelGrey: '#2b2b2a',
};

/**
 * Icon wrapper component with consistent props handling
 * Supports brand-style colored circular backgrounds
 */
export const IconWrapper: React.FC<
  IconProps & { children: React.ReactNode; viewBox?: string }
> = ({
  size = 24,
  color = 'currentColor',
  className = '',
  title,
  animated = false,
  children,
  viewBox = '0 0 24 24',
  backgroundColor,
  showBackground = false,
}) => {
  // When showing background, use dark color for icon visibility
  const iconColor = showBackground && backgroundColor ? '#2b2b2a' : color;

  if (showBackground && backgroundColor) {
    // Brand manual style: icon on colored circular background
    const padding = size * 0.25;
    const totalSize = size + padding * 2;

    return (
      <div
        className={`inline-flex items-center justify-center rounded-full ${animated ? 'animate-zostel-pulse' : ''} ${className}`}
        style={{
          width: totalSize,
          height: totalSize,
          backgroundColor,
        }}
        role={title ? 'img' : 'presentation'}
        aria-label={title}
      >
        {title && <span className="sr-only">{title}</span>}
        <svg
          width={size}
          height={size}
          viewBox={viewBox}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {children}
        </svg>
      </div>
    );
  }

  // Standard icon without background
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animated ? 'animate-zostel-pulse' : ''} ${className}`}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
};

/**
 * Pre-configured icon with brand background
 * Use this for showcasing icons in the brand manual style
 */
export const BrandIcon: React.FC<
  IconProps & {
    children: React.ReactNode;
    viewBox?: string;
    bgColor: keyof typeof iconBackgroundColors;
  }
> = ({ bgColor, ...props }) => (
  <IconWrapper
    {...props}
    showBackground
    backgroundColor={iconBackgroundColors[bgColor]}
  />
);

export default IconWrapper;
