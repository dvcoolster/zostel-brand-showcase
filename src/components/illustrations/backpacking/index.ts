// Zostel Brand Backpacking Elements
// Brand Manual Page 36

export { TentSimple } from './TentSimple';
export { CompassRoseFull } from './CompassRoseFull';
export { TrailPath } from './TrailPath';

// Backpacking registry for dynamic usage
export const backpackingIllustrations = {
  TentSimple: 'TentSimple',
  CompassRoseFull: 'CompassRoseFull',
  TrailPath: 'TrailPath',
} as const;

export type BackpackingName = keyof typeof backpackingIllustrations;
