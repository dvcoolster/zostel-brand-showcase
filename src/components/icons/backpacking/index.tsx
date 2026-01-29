import React from 'react';
import { IconWrapper, IconProps } from '../IconBase';

/**
 * BACKPACKING ICONS
 * 15 icons representing the backpacking and travel lifestyle
 */

// Mountains
export const MountainsIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Mountains">
    <path d="M8 21l4-10 4 10" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 21l6-12 3 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 21l4-8 4 8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 21h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Binoculars
export const BinocularsIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Binoculars">
    <circle cx="6" cy="14" r="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="18" cy="14" r="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M10 14h4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M6 10V6M18 10V6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M3 6h6M15 6h6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Wood Log
export const WoodLogIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Wood Log">
    <ellipse cx="8" cy="12" rx="6" ry="8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 4c3.3 0 6 3.58 6 8s-2.7 8-6 8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <ellipse cx="16" cy="12" rx="6" ry="8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 8c1.5 1 2.5 2.5 2.5 4s-1 3-2.5 4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Tent
export const TentIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Tent">
    <path d="M12 2L2 22h20L12 2z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 2v20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 22l-3-6h6l-3 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Signpost
export const SignpostIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Signpost">
    <path d="M12 2v20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M5 6h10l3 2-3 2H5V6z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 14H9l-3 2 3 2h10v-4z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Compass
export const CompassIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Compass">
    <circle cx="12" cy="12" r="10" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Hot Air Balloon
export const BalloonIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Hot Air Balloon">
    <path d="M12 2c-4.4 0-8 4-8 9 0 3.5 2.5 5.5 5 7l1 1h4l1-1c2.5-1.5 5-3.5 5-7 0-5-3.6-9-8-9z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 19h8v2a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 2v16" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Deer/Stag
export const DeerIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Deer">
    <path d="M6 2l2 4M18 2l-2 4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M4 4l2 2M20 4l-2 2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <ellipse cx="12" cy="11" rx="6" ry="5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 16v5M16 16v5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="9" cy="10" r="1" fill={props.color || 'currentColor'} />
    <circle cx="15" cy="10" r="1" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Map
export const MapIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Map">
    <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 3v15M15 6v15" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Arrow/Direction
export const ArrowIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Direction Arrow">
    <path d="M12 2l7 10H5l7-10z" fill={props.color || 'currentColor'} />
    <rect x="9" y="12" width="6" height="10" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Campfire
export const CampfireIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Campfire">
    <path d="M12 3c-1.5 2-3 4-3 6 0 1.66 1.34 3 3 3s3-1.34 3-3c0-2-1.5-4-3-6z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 7c-.5.67-1 1.33-1 2 0 .55.45 1 1 1s1-.45 1-1c0-.67-.5-1.33-1-2z" fill={props.color || 'currentColor'} />
    <path d="M5 21l3-7h8l3 7" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 21h18" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Compass Rose
export const CompassRoseIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Compass Rose">
    <circle cx="12" cy="12" r="10" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <text x="12" y="8" textAnchor="middle" fontSize="4" fill={props.color || 'currentColor'} fontWeight="bold">N</text>
    <text x="12" y="19" textAnchor="middle" fontSize="4" fill={props.color || 'currentColor'}>S</text>
    <text x="5" y="13" textAnchor="middle" fontSize="4" fill={props.color || 'currentColor'}>W</text>
    <text x="19" y="13" textAnchor="middle" fontSize="4" fill={props.color || 'currentColor'}>E</text>
  </IconWrapper>
);

// Backpack
export const BackpackIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Backpack">
    <rect x="5" y="7" width="14" height="15" rx="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 7V5a4 4 0 018 0v2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M5 12h14" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <rect x="8" y="15" width="8" height="4" rx="1" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Hiking Pole
export const HikingPoleIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Hiking Pole">
    <path d="M12 2l-8 20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M8 6h8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="12" cy="2" r="1" fill={props.color || 'currentColor'} />
    <path d="M3 22l2-2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Sleeping Bag
export const SleepingBagIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Sleeping Bag">
    <path d="M5 4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V4z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M5 8h14" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="12" cy="5" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M9 12v6M12 11v7M15 12v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Export all backpacking icons
export const backpackingIcons = {
  'mountains': MountainsIcon,
  'binoculars': BinocularsIcon,
  'wood-log': WoodLogIcon,
  'tent': TentIcon,
  'signpost': SignpostIcon,
  'compass': CompassIcon,
  'balloon': BalloonIcon,
  'deer': DeerIcon,
  'map': MapIcon,
  'arrow': ArrowIcon,
  'campfire': CampfireIcon,
  'compass-rose': CompassRoseIcon,
  'backpack': BackpackIcon,
  'hiking-pole': HikingPoleIcon,
  'sleeping-bag': SleepingBagIcon,
};

export type BackpackingIconName = keyof typeof backpackingIcons;
