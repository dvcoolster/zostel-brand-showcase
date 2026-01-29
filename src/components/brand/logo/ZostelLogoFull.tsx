import React from 'react';
import { ZostelSymbol } from './ZostelSymbol';
import { ZostelWordmarkText } from './ZostelWordmark';

interface ZostelLogoFullProps {
  size?: number; // Symbol size
  layout?: 'horizontal' | 'vertical';
  color?: 'default' | 'white' | 'orange';
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
}

/**
 * Zostel Full Logo - Symbol + Wordmark combined
 *
 * Supports both horizontal (symbol left, text right) and
 * vertical (symbol top, text bottom) layouts.
 */
export const ZostelLogoFull: React.FC<ZostelLogoFullProps> = ({
  size = 48,
  layout = 'horizontal',
  color = 'default',
  showWordmark = true,
  animated = false,
  className = '',
}) => {
  const colors = {
    default: { symbol: '#f15824', text: '#2b2b2a' },
    white: { symbol: '#FFFFFF', text: '#FFFFFF' },
    orange: { symbol: '#f15824', text: '#f15824' },
  };

  const { symbol: symbolColor, text: textColor } = colors[color];

  const wordmarkSize = layout === 'horizontal'
    ? (size < 32 ? 'sm' : size < 48 ? 'md' : 'lg')
    : (size < 48 ? 'sm' : size < 64 ? 'md' : 'lg');

  if (layout === 'vertical') {
    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        <ZostelSymbol
          size={size}
          color={symbolColor}
          animated={animated}
        />
        {showWordmark && (
          <ZostelWordmarkText
            color={textColor}
            size={wordmarkSize as 'sm' | 'md' | 'lg'}
            spaced
          />
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <ZostelSymbol
        size={size}
        color={symbolColor}
        animated={animated}
      />
      {showWordmark && (
        <ZostelWordmarkText
          color={textColor}
          size={wordmarkSize as 'sm' | 'md' | 'lg'}
        />
      )}
    </div>
  );
};

/**
 * ZostelLogoCompact - For tight spaces like mobile headers
 */
export const ZostelLogoCompact: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({
  size = 32,
  color = '#f15824',
  className = '',
}) => (
  <ZostelSymbol size={size} color={color} className={className} />
);

export default ZostelLogoFull;
