import React from 'react';
import { IconWrapper, IconProps } from '../IconBase';

/**
 * UI ICONS
 * 10 essential icons for user interface elements
 */

// Menu (hamburger)
export const MenuIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Menu">
    <path d="M3 6h18M3 12h18M3 18h18" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Close (X)
export const CloseIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Close">
    <path d="M6 6l12 12M6 18L18 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Search
export const SearchIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Search">
    <circle cx="11" cy="11" r="7" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M21 21l-4.35-4.35" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// User
export const UserIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="User">
    <circle cx="12" cy="7" r="4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M5 21v-2a7 7 0 0114 0v2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Heart
export const HeartIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Favorite">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Share
export const ShareIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Share">
    <circle cx="18" cy="5" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="6" cy="12" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="18" cy="19" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Download
export const DownloadIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Download">
    <path d="M12 3v12m0 0l-4-4m4 4l4-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// External Link
export const ExternalLinkIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="External Link">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M15 3h6v6M10 14L21 3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Chevron Left
export const ChevronLeftIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Previous">
    <path d="M15 18l-6-6 6-6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Chevron Right
export const ChevronRightIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Next">
    <path d="M9 18l6-6-6-6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
  </IconWrapper>
);

// Export all UI icons
export const uiIcons = {
  'menu': MenuIcon,
  'close': CloseIcon,
  'search': SearchIcon,
  'user': UserIcon,
  'heart': HeartIcon,
  'share': ShareIcon,
  'download': DownloadIcon,
  'external-link': ExternalLinkIcon,
  'chevron-left': ChevronLeftIcon,
  'chevron-right': ChevronRightIcon,
};

export type UIIconName = keyof typeof uiIcons;
