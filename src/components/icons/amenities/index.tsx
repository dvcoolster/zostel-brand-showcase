import React from 'react';
import { IconWrapper, IconProps } from '../IconBase';

/**
 * AMENITY ICONS
 * 12 icons representing hostel amenities
 * Each has a characteristic circular colored background in the brand style
 */

// 24x7 Help Desk - Clock icon
export const HelpDeskIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="24x7 Help Desk">
    <circle cx="12" cy="12" r="10" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 6v6l4 2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Air Conditioning - Snowflake icon
export const AirConditioningIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Air Conditioned">
    <path d="M12 2v20M12 2l4 4M12 2L8 6M12 22l4-4M12 22l-4-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 12h20M2 12l4-4M2 12l4 4M22 12l-4-4M22 12l-4 4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M4.93 4.93l14.14 14.14M4.93 4.93l2.83 4.24M4.93 4.93l4.24 2.83" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M19.07 4.93L4.93 19.07M19.07 4.93l-2.83 4.24M19.07 4.93l-4.24 2.83" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Restaurant - Fork and Spoon
export const RestaurantIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Cafes & Restaurants">
    <path d="M3 2v7c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M7 2v20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M21 15V2c-2.8 0-5 2.2-5 5v6c0 1.1.9 2 2 2h3z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 15v7" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Kitchen - Stacked plates
export const KitchenIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Common Kitchen">
    <ellipse cx="12" cy="8" rx="9" ry="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M3 8v4c0 1.66 4.03 3 9 3s9-1.34 9-3V8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M3 12v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Games - Grid of circles
export const GamesIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Board Games & Consoles">
    <circle cx="8" cy="8" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="16" cy="8" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="8" cy="16" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="16" cy="16" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Lakeside View - Mountain with water
export const LakesideIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Lakeside View">
    <path d="M8 21l4-12 4 12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 21l6-9 4 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 21l4-6 4 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 21h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="18" cy="5" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Bed - Comfortable beds
export const BedIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Comfortable Beds">
    <path d="M2 18v-6a2 2 0 012-2h16a2 2 0 012 2v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 10V6a2 2 0 012-2h4v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 18h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 22v-4M22 22v-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Hangout - People
export const HangoutIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Common Hangout Areas">
    <circle cx="12" cy="5" r="3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 8v6M8 21v-7a4 4 0 018 0v7" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="5" cy="8" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M5 10v5l-2 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="19" cy="8" r="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M19 10v5l2 6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// WiFi - Signal waves
export const WifiIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Fast WiFi">
    <path d="M12 20h.01" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M8.5 16.5a5 5 0 017 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M5 12.5a10 10 0 0114 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M2 8.5a15 15 0 0120 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Laundry - Washing machine
export const LaundryIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Laundry Services">
    <rect x="3" y="2" width="18" height="20" rx="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <circle cx="12" cy="14" r="5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 11c1.5 0 2.5 1 2.5 2.5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="7" cy="6" r="1" fill={props.color || 'currentColor'} />
    <circle cx="11" cy="6" r="1" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Lockers - Key icon
export const LockersIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Secure Lockers">
    <circle cx="8" cy="8" r="5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M13 8h9" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M18 8v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M22 8v3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Television
export const TelevisionIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Television">
    <rect x="2" y="4" width="20" height="14" rx="2" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 21h8M12 18v3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Export all amenity icons
export const amenityIcons = {
  'help-desk': HelpDeskIcon,
  'air-conditioning': AirConditioningIcon,
  'restaurant': RestaurantIcon,
  'kitchen': KitchenIcon,
  'games': GamesIcon,
  'lakeside': LakesideIcon,
  'bed': BedIcon,
  'hangout': HangoutIcon,
  'wifi': WifiIcon,
  'laundry': LaundryIcon,
  'lockers': LockersIcon,
  'television': TelevisionIcon,
};

/**
 * Brand-approved background colors for each amenity icon
 * Based on Zostel brand manual page 27
 */
export const amenityIconBackgrounds: Record<keyof typeof amenityIcons, string> = {
  'help-desk': '#FFE566',       // Yellow - matches brand manual
  'air-conditioning': '#66DDFF', // Cyan - matches brand manual
  'restaurant': '#88DD44',       // Green - matches brand manual
  'kitchen': '#FFAA00',          // Orange/amber - matches brand manual
  'games': '#66DDFF',            // Light blue - matches brand manual
  'lakeside': '#88DD44',         // Green - matches brand manual
  'bed': '#00AA77',              // Teal - matches brand manual
  'hangout': '#FFAA00',          // Orange/peach - matches brand manual
  'wifi': '#CC99DD',             // Purple - matches brand manual
  'laundry': '#FF8899',          // Coral - matches brand manual
  'lockers': '#CC99DD',          // Purple/lavender - matches brand manual
  'television': '#66DDFF',       // Light blue - matches brand manual
};

export type AmenityIconName = keyof typeof amenityIcons;
