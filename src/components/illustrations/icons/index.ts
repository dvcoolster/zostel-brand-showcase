// Zostel Brand Backpacking Icons - Thick Border Style
// Brand Manual Page 38

export { IconMountains, IconMountainsFilled } from './IconMountains';
export { IconBinoculars } from './IconBinoculars';
export { IconWoodLog } from './IconWoodLog';
export { IconTent } from './IconTent';
export { IconSignpost } from './IconSignpost';
export { IconCompass } from './IconCompass';
export { IconHotAirBalloon } from './IconHotAirBalloon';
export { IconDeer } from './IconDeer';
export { IconMap } from './IconMap';
export { IconArrow } from './IconArrow';
export { IconCampfire } from './IconCampfire';
export { IconCompassRose } from './IconCompassRose';

// Icons registry for dynamic usage
export const backpackingIconIllustrations = {
  IconMountains: 'IconMountains',
  IconMountainsFilled: 'IconMountainsFilled',
  IconBinoculars: 'IconBinoculars',
  IconWoodLog: 'IconWoodLog',
  IconTent: 'IconTent',
  IconSignpost: 'IconSignpost',
  IconCompass: 'IconCompass',
  IconHotAirBalloon: 'IconHotAirBalloon',
  IconDeer: 'IconDeer',
  IconMap: 'IconMap',
  IconArrow: 'IconArrow',
  IconCampfire: 'IconCampfire',
  IconCompassRose: 'IconCompassRose',
} as const;

export type BackpackingIconName = keyof typeof backpackingIconIllustrations;
