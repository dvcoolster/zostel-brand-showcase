import React, { useState } from 'react';

interface ColorSwatchProps {
  name: string;
  hex: string;
  pantone?: string;
  className?: string;
}

/**
 * Individual Color Swatch
 * Click to copy hex value to clipboard
 */
export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  name,
  hex,
  pantone,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine if text should be light or dark based on background
  const isLight = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
  };

  const textColor = isLight(hex) ? 'text-zostel-grey' : 'text-white';

  return (
    <button
      onClick={handleCopy}
      className={`group relative overflow-hidden rounded-lg transition-all zostel-hover-lift ${className}`}
      style={{ backgroundColor: hex }}
    >
      <div className={`p-4 h-32 flex flex-col justify-end ${textColor}`}>
        <div className="font-bold text-sm">{name}</div>
        <div className="text-xs opacity-80 font-mono">{hex}</div>
        {pantone && <div className="text-xs opacity-60">{pantone}</div>}
      </div>

      {/* Copy overlay */}
      <div
        className={`absolute inset-0 flex items-center justify-center bg-black/50 text-white font-bold transition-opacity ${
          copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        {copied ? 'Copied!' : 'Click to copy'}
      </div>
    </button>
  );
};

/**
 * Generate tints of a color (lighter versions)
 * @param hex - Base hex color
 * @param levels - Array of tint percentages (100 = full color, 20 = very light)
 */
function generateTints(hex: string, levels: number[] = [100, 80, 60, 40, 20]): string[] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return levels.map((level) => {
    const factor = level / 100;
    const newR = Math.round(r + (255 - r) * (1 - factor));
    const newG = Math.round(g + (255 - g) * (1 - factor));
    const newB = Math.round(b + (255 - b) * (1 - factor));
    return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
  });
}

/**
 * Color Tint Row Component
 * Shows a color with its tint variations
 */
const ColorTintRow: React.FC<{
  name: string;
  hex: string;
  showLabels?: boolean;
}> = ({ name, hex, showLabels = false }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const tints = generateTints(hex);

  const handleCopy = async (hexValue: string) => {
    await navigator.clipboard.writeText(hexValue);
    setCopiedHex(hexValue);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-medium text-zostel-grey">{name}</span>
        <span className="text-xs text-zostel-grey/50 font-mono">{hex}</span>
      </div>
      <div className="flex gap-1">
        {tints.map((tint, index) => {
          const level = [100, 80, 60, 40, 20][index];
          const isLight = (h: string) => {
            const rVal = parseInt(h.slice(1, 3), 16);
            const gVal = parseInt(h.slice(3, 5), 16);
            const bVal = parseInt(h.slice(5, 7), 16);
            return (0.299 * rVal + 0.587 * gVal + 0.114 * bVal) / 255 > 0.5;
          };

          return (
            <button
              key={tint}
              onClick={() => handleCopy(tint)}
              className="group relative flex-1 h-12 rounded-md transition-transform hover:scale-105 hover:z-10 first:rounded-l-lg last:rounded-r-lg"
              style={{ backgroundColor: tint }}
              title={`${level}% - ${tint}`}
            >
              {showLabels && (
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-medium ${isLight(tint) ? 'text-zostel-grey/70' : 'text-white/70'}`}>
                  {level}%
                </span>
              )}
              {copiedHex === tint && (
                <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${isLight(tint) ? 'text-zostel-grey' : 'text-white'}`}>
                  Copied!
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Color Palette Section
 * Displays all brand colors organized by category with tint variations
 */
export const ColorPalette: React.FC<{ className?: string }> = ({ className }) => {
  const primaryColors = [
    { name: 'Warm Orange', hex: '#f15824', pantone: 'PANTONE 7417 C' },
    { name: 'Steel Grey', hex: '#2b2b2a', pantone: 'PANTONE 7540 C' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Beige', hex: '#F0EDDE' },
  ];

  const secondaryPalettes = [
    {
      name: 'Sunny Days',
      colors: [
        { name: 'Sunny Yellow', hex: '#FFAA00' },
        { name: 'Deep Orange', hex: '#FF5500' },
        { name: 'Lemon', hex: '#FFF000' },
      ],
    },
    {
      name: 'Waters',
      colors: [
        { name: 'Sky Blue', hex: '#99DDFF' },
        { name: 'Aqua', hex: '#33CCCC' },
        { name: 'Deep Cyan', hex: '#0066CC' },
      ],
    },
    {
      name: 'Fields',
      colors: [
        { name: 'Lime', hex: '#CCFF00' },
        { name: 'Teal', hex: '#00AA77' },
        { name: 'Green', hex: '#99DD00' },
      ],
    },
    {
      name: 'Flowers',
      colors: [
        { name: 'Magenta', hex: '#FF0066' },
        { name: 'Peach', hex: '#FFCC77' },
        { name: 'Pink', hex: '#FF1199' },
      ],
    },
    {
      name: 'Valleys',
      colors: [
        { name: 'Purple', hex: '#9955CC' },
        { name: 'Lavender', hex: '#6688CC' },
        { name: 'Mauve', hex: '#FF99CC' },
      ],
    },
  ];

  const corporateColors = [
    { name: 'Corporate Orange', hex: '#f15824' },
    { name: 'Warm Grey', hex: '#6B6B6A' },
    { name: 'Charcoal', hex: '#2b2b2a' },
  ];

  const greyScale = [
    { name: 'Black', hex: '#000000' },
    { name: 'Dark Grey', hex: '#333333' },
    { name: 'Medium Grey', hex: '#666666' },
    { name: 'Light Grey', hex: '#999999' },
    { name: 'Pale Grey', hex: '#CCCCCC' },
  ];

  return (
    <div className={className}>
      {/* Primary Colors */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-zostel-grey mb-6">Primary Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {primaryColors.map((color) => (
            <ColorSwatch
              key={color.hex}
              {...color}
            />
          ))}
        </div>
      </div>

      {/* Secondary Palettes with Tints */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-zostel-grey mb-2">Secondary Palettes</h3>
        <p className="text-sm text-zostel-grey/60 mb-6">Click any tint to copy the hex value. Tints range from 100% (full) to 20% (lightest).</p>
        <div className="space-y-8">
          {secondaryPalettes.map((palette, paletteIndex) => (
            <div key={palette.name} className="bg-white/50 rounded-xl p-6 border border-zostel-beige">
              <h4 className="text-lg font-semibold text-zostel-grey mb-4">
                {palette.name}
              </h4>
              <div className="space-y-2">
                {palette.colors.map((color, colorIndex) => (
                  <ColorTintRow
                    key={color.hex}
                    name={color.name}
                    hex={color.hex}
                    showLabels={paletteIndex === 0 && colorIndex === 0}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate Colors */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-zostel-grey mb-2">Corporate Colors</h3>
        <p className="text-sm text-zostel-grey/60 mb-6">For professional and corporate communications.</p>
        <div className="bg-white/50 rounded-xl p-6 border border-zostel-beige">
          {corporateColors.map((color) => (
            <ColorTintRow
              key={color.hex}
              name={color.name}
              hex={color.hex}
            />
          ))}
        </div>
      </div>

      {/* Grey Scale */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-zostel-grey mb-2">Grey Scale</h3>
        <p className="text-sm text-zostel-grey/60 mb-6">Neutral tones for text, backgrounds, and UI elements.</p>
        <div className="bg-white/50 rounded-xl p-6 border border-zostel-beige">
          {greyScale.map((color) => (
            <ColorTintRow
              key={color.hex}
              name={color.name}
              hex={color.hex}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Gradient Showcase
 * Displays brand gradients with click-to-copy functionality
 */
export const GradientShowcase: React.FC<{ className?: string }> = ({ className }) => {
  const [copiedGradient, setCopiedGradient] = useState<string | null>(null);

  const gradients = [
    {
      name: 'Sunset',
      className: 'gradient-sunset',
      css: 'linear-gradient(135deg, #FFAA00, #f15824, #FF0066)',
    },
    {
      name: 'Ocean',
      className: 'gradient-ocean',
      css: 'linear-gradient(135deg, #99DDFF, #33CCCC, #0066CC)',
    },
    {
      name: 'Forest',
      className: 'gradient-forest',
      css: 'linear-gradient(135deg, #CCFF00, #00AA77, #99DD00)',
    },
    {
      name: 'Brand',
      className: 'gradient-brand',
      css: 'linear-gradient(135deg, #f15824, #FF0066)',
    },
  ];

  const handleCopy = async (name: string, css: string) => {
    await navigator.clipboard.writeText(css);
    setCopiedGradient(name);
    setTimeout(() => setCopiedGradient(null), 2000);
  };

  return (
    <div className={className}>
      <h3 className="text-2xl font-bold text-zostel-grey mb-6">Gradients</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gradients.map((gradient) => (
          <button
            key={gradient.name}
            className={`${gradient.className} group relative h-32 rounded-lg flex items-end p-4 zostel-hover-lift cursor-pointer overflow-hidden`}
            onClick={() => handleCopy(gradient.name, gradient.css)}
          >
            <span className="text-white font-bold text-sm">{gradient.name}</span>

            {/* Copy overlay */}
            <div
              className={`absolute inset-0 flex items-center justify-center bg-black/50 text-white font-bold transition-opacity ${
                copiedGradient === gradient.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              {copiedGradient === gradient.name ? 'Copied!' : 'Click to copy'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
