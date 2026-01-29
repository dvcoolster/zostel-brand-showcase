// Zostel Brand Nature Elements
// Brand Manual Pages 33-34

export { WaterWaves } from './WaterWaves';
export { FieldPines } from './FieldPines';
export { ValleyMountains } from './ValleyMountains';

// Nature registry for dynamic usage
export const natureIllustrations = {
  WaterWaves: 'WaterWaves',
  FieldPines: 'FieldPines',
  ValleyMountains: 'ValleyMountains',
} as const;

export type NatureName = keyof typeof natureIllustrations;
