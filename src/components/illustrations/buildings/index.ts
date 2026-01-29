// Zostel Building Illustrations

export { ZostelHostel } from './ZostelHostel';

export const buildingIllustrations = {
  ZostelHostel: 'ZostelHostel',
} as const;

export type BuildingName = keyof typeof buildingIllustrations;
