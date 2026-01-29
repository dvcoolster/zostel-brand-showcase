/**
 * ZOSTEL ICON LIBRARY
 *
 * A comprehensive collection of 55 custom-designed icons
 * organized into 5 categories:
 *
 * - Amenities (12): Hostel facility icons
 * - Backpacking (15): Travel and adventure icons
 * - Nature (12): Natural elements and illustrations
 * - Landmarks (6): Indian landmark icons
 * - UI (10): User interface icons
 */

// Base icon utilities and brand colors
export * from './IconBase';
export { iconBackgroundColors, BrandIcon } from './IconBase';

// Amenity icons (12)
export * from './amenities';
export { amenityIcons, type AmenityIconName } from './amenities';

// Backpacking icons (15)
export * from './backpacking';
export { backpackingIcons, type BackpackingIconName } from './backpacking';

// Nature icons (12)
export * from './nature';
export { natureIcons, type NatureIconName } from './nature';

// Landmark icons (6)
export * from './landmarks';
export { landmarkIcons, type LandmarkIconName } from './landmarks';

// UI icons (10)
export * from './ui';
export { uiIcons, type UIIconName } from './ui';

// Combined icon registry
import { amenityIcons } from './amenities';
import { backpackingIcons } from './backpacking';
import { natureIcons } from './nature';
import { landmarkIcons } from './landmarks';
import { uiIcons } from './ui';

export const allIcons = {
  ...amenityIcons,
  ...backpackingIcons,
  ...natureIcons,
  ...landmarkIcons,
  ...uiIcons,
};

export type IconName = keyof typeof allIcons;

// Icon categories for filtering
export const iconCategories = {
  amenities: Object.keys(amenityIcons),
  backpacking: Object.keys(backpackingIcons),
  nature: Object.keys(natureIcons),
  landmarks: Object.keys(landmarkIcons),
  ui: Object.keys(uiIcons),
} as const;

export type IconCategory = keyof typeof iconCategories;

// Icon metadata for the showcase
// Background colors match brand manual page 27 icon style
export const iconMeta = {
  amenities: {
    label: 'Amenities',
    description: 'Hostel facility and service icons',
    count: Object.keys(amenityIcons).length,
    color: '#FFE566', // Sunny yellow
    bgColors: ['#FFE566', '#66DDFF', '#88DD44', '#FFAA00', '#CC99DD', '#FF8899'],
  },
  backpacking: {
    label: 'Backpacking',
    description: 'Travel and adventure icons',
    count: Object.keys(backpackingIcons).length,
    color: '#00AA77', // Teal
    bgColors: ['#00AA77', '#66DDFF', '#88DD44', '#FFAA00'],
  },
  nature: {
    label: 'Nature',
    description: 'Natural elements and illustrations',
    count: Object.keys(natureIcons).length,
    color: '#88DD44', // Green
    bgColors: ['#88DD44', '#AAEE66', '#00AA77', '#66DDFF'],
  },
  landmarks: {
    label: 'Landmarks',
    description: 'Iconic Indian landmark icons',
    count: Object.keys(landmarkIcons).length,
    color: '#f15824', // Zostel orange
    bgColors: ['#f15824', '#FFAA00', '#FF8899'],
  },
  ui: {
    label: 'UI',
    description: 'User interface icons',
    count: Object.keys(uiIcons).length,
    color: '#2b2b2a', // Steel grey
    bgColors: ['#F0EDDE', '#66DDFF', '#CC99DD'],
  },
};

// Total icon count
export const totalIconCount = Object.values(iconMeta).reduce(
  (sum, cat) => sum + cat.count,
  0
);

// Utility function to get icon by name
export function getIcon(name: IconName) {
  return allIcons[name];
}

// Utility function to get icons by category
export function getIconsByCategory(category: IconCategory) {
  switch (category) {
    case 'amenities':
      return amenityIcons;
    case 'backpacking':
      return backpackingIcons;
    case 'nature':
      return natureIcons;
    case 'landmarks':
      return landmarkIcons;
    case 'ui':
      return uiIcons;
    default:
      return {};
  }
}

// Search icons by name
export function searchIcons(query: string): IconName[] {
  const normalizedQuery = query.toLowerCase();
  return (Object.keys(allIcons) as IconName[]).filter((name) =>
    name.toLowerCase().includes(normalizedQuery)
  );
}
