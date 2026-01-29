import React from 'react';

interface ThemeLinesProps {
  theme?: 'adventure' | 'explore' | 'wellness' | 'custom';
  customWords?: string[];
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'white' | 'grey' | 'orange';
  animated?: boolean;
  className?: string;
}

const themePresets = {
  adventure: ['RUN', 'CLIMB', 'CHASE', 'LAUGH'],
  explore: ['EXPLORE', 'SEE', 'TRAVEL', 'GROW'],
  wellness: ['PLAY', 'STRETCH', 'LIFT', 'BREATHE'],
  custom: ['LIVE', 'IT', 'NOW', '.'],
};

const sizeClasses = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-6xl',
  xl: 'text-8xl',
};

const colorClasses = {
  white: 'text-white',
  grey: 'text-zostel-grey',
  orange: 'text-zostel-orange',
};

/**
 * Theme Lines Component
 *
 * Displays the characteristic stacked action words that embody
 * the Zostel spirit. Words appear with varying opacities.
 */
export const ThemeLines: React.FC<ThemeLinesProps> = ({
  theme = 'adventure',
  customWords,
  size = 'lg',
  color = 'white',
  animated = false,
  className = '',
}) => {
  const words = customWords || themePresets[theme];

  return (
    <div className={`zostel-theme-stack ${sizeClasses[size]} ${colorClasses[color]} ${className}`}>
      {words.map((word, index) => (
        <span
          key={word}
          className={`font-extrabold leading-none ${animated ? 'animate-zostel-fade-up opacity-0' : ''}`}
          style={{
            animationDelay: animated ? `${index * 150}ms` : undefined,
            animationFillMode: animated ? 'forwards' : undefined,
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
};

/**
 * Interactive Theme Lines Showcase
 * Allows cycling through different theme presets
 */
export const ThemeShowcase: React.FC<{ className?: string }> = ({ className }) => {
  const [activeTheme, setActiveTheme] = React.useState<keyof typeof themePresets>('adventure');

  const themes: (keyof typeof themePresets)[] = ['adventure', 'explore', 'wellness'];

  return (
    <div className={className}>
      <div className="flex gap-4 mb-8">
        {themes.map((theme) => (
          <button
            key={theme}
            onClick={() => setActiveTheme(theme)}
            className={`px-4 py-2 rounded-full text-sm font-bold uppercase transition-all ${
              activeTheme === theme
                ? 'bg-zostel-orange text-white'
                : 'bg-zostel-beige text-zostel-grey hover:bg-zostel-orange/20'
            }`}
          >
            {theme}
          </button>
        ))}
      </div>

      <div className="relative h-80 flex items-center">
        <ThemeLines
          key={activeTheme}
          theme={activeTheme}
          size="xl"
          color="grey"
          animated
        />
      </div>
    </div>
  );
};

/**
 * Tagline Band Component
 * The characteristic grey band with "LIVE IT. NOW."
 */
export const TaglineBand: React.FC<{
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ className = '', size = 'md' }) => {
  const sizeStyles = {
    sm: 'py-2 text-sm',
    md: 'py-3 text-base',
    lg: 'py-4 text-lg',
  };

  return (
    <div className={`zostel-band ${sizeStyles[size]} ${className}`}>
      <span className="tracking-wide">LIVE IT. NOW.</span>
    </div>
  );
};

export default ThemeLines;
