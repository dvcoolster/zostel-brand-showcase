// Zostel Brand Landmarks - 5 City-Specific Illustrations
// Brand Manual Page 37

export { IndiaGate } from './IndiaGate';
export { TajMahal } from './TajMahal';
export { Charminar } from './Charminar';
export { RajasthanTurban } from './RajasthanTurban';
export { KeralaBoat } from './KeralaBoat';

// Landmarks registry for dynamic usage
export const landmarkIllustrations = {
  IndiaGate: 'IndiaGate',
  TajMahal: 'TajMahal',
  Charminar: 'Charminar',
  RajasthanTurban: 'RajasthanTurban',
  KeralaBoat: 'KeralaBoat',
} as const;

export type LandmarkName = keyof typeof landmarkIllustrations;
