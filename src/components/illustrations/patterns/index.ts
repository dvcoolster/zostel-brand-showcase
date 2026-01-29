// Zostel Brand Patterns - Khovar and Gond Art Styles
// Brand Manual Pages 34-35

export { KhovarCircles } from './KhovarCircles';
export { GondWavePattern } from './GondWavePattern';
export { GondLinePattern } from './GondLinePattern';

// Patterns registry for dynamic usage
export const patternIllustrations = {
  KhovarCircles: 'KhovarCircles',
  GondWavePattern: 'GondWavePattern',
  GondLinePattern: 'GondLinePattern',
} as const;

export type PatternName = keyof typeof patternIllustrations;
