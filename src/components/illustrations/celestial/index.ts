// Zostel Brand Celestial Elements
// Brand Manual Page 32

export { SunRadiant } from './SunRadiant';
export { MoonDotted } from './MoonDotted';

// Celestial registry for dynamic usage
export const celestialIllustrations = {
  SunRadiant: 'SunRadiant',
  MoonDotted: 'MoonDotted',
} as const;

export type CelestialName = keyof typeof celestialIllustrations;
