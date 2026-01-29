// Zostel Brand People/Activities - 4 Illustrations
// Brand Manual Page 36

export { Cyclist } from './Cyclist';
export { ScubaDiver } from './ScubaDiver';
export { BungeeJumper } from './BungeeJumper';
export { Skier } from './Skier';
export { BackpackerSitting } from './BackpackerSitting';

// People registry for dynamic usage
export const peopleIllustrations = {
  Cyclist: 'Cyclist',
  ScubaDiver: 'ScubaDiver',
  BungeeJumper: 'BungeeJumper',
  Skier: 'Skier',
  BackpackerSitting: 'BackpackerSitting',
} as const;

export type PeopleName = keyof typeof peopleIllustrations;
