import React from 'react';
import { IconWrapper, IconProps } from '../IconBase';

/**
 * NATURE ICONS
 * 12 icons representing nature elements and illustrations
 * Inspired by the Zostel brand's minimal, geometric illustration style
 */

// Tree with leaves pattern
export const TreeLeafIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Tree">
    <path d="M12 22V8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="12" cy="6" r="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="8" cy="10" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="16" cy="10" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="12" cy="12" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Bare branch tree
export const TreeBareIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Bare Tree">
    <path d="M12 22V6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 6l-5-4M12 6l5-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 10l-4-3M12 10l4-3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 14l-3-2M12 14l3-2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Pine tree (triangle)
export const TreePineIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Pine Tree">
    <path d="M12 2l8 10h-4l4 6H4l4-6H4l8-10z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 18v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Dotted/circular tree
export const TreeDottedIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Dotted Tree">
    <path d="M12 22v-8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="12" cy="8" r="6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeDasharray="2 2" />
    <circle cx="12" cy="8" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Linear leaf tree
export const TreeLinearIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Linear Tree">
    <path d="M12 22V4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 4l-6 6M12 4l6 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 8l-5 5M12 8l5 5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M12 12l-4 4M12 12l4 4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Sun with rays
export const SunIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Sun">
    <circle cx="12" cy="12" r="5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Moon (spiral dotted)
export const MoonIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Moon">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="10" r="1" fill={props.color || 'currentColor'} />
    <circle cx="12" cy="14" r="1" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Water wave
export const WaterWaveIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Water Wave">
    <path d="M2 6c2-2 4-2 6 0s4 2 6 0 4-2 6 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Valley/mountains with gradient
export const ValleyIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Valley">
    <path d="M2 20l5-8 4 5 6-10 5 13" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 20h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Flower
export const FlowerIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Flower">
    <circle cx="12" cy="12" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="12" cy="5" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="19" cy="12" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="12" cy="19" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="5" cy="12" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 21v-2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Bird
export const BirdIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Bird">
    <path d="M3 12c0 0 3-8 9-8s9 8 9 8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M3 12c0 0 3 4 9 4s9-4 9-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="8" cy="10" r="1" fill={props.color || 'currentColor'} />
    <path d="M21 12l-3-2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Butterfly
export const ButterflyIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Butterfly">
    <path d="M12 6v12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <ellipse cx="7" cy="9" rx="5" ry="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <ellipse cx="17" cy="9" rx="5" ry="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <ellipse cx="7" cy="15" rx="4" ry="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <ellipse cx="17" cy="15" rx="4" ry="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M10 3l2 3 2-3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Export all nature icons
export const natureIcons = {
  'tree-leaf': TreeLeafIcon,
  'tree-bare': TreeBareIcon,
  'tree-pine': TreePineIcon,
  'tree-dotted': TreeDottedIcon,
  'tree-linear': TreeLinearIcon,
  'sun': SunIcon,
  'moon': MoonIcon,
  'water-wave': WaterWaveIcon,
  'valley': ValleyIcon,
  'flower': FlowerIcon,
  'bird': BirdIcon,
  'butterfly': ButterflyIcon,
};

export type NatureIconName = keyof typeof natureIcons;
