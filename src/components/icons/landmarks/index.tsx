import React from 'react';
import { IconWrapper, IconProps } from '../IconBase';

/**
 * LANDMARK ICONS
 * 6 icons representing iconic Indian landmarks
 * Featured in city-specific Zostel communications
 */

// India Gate (Delhi)
export const IndiaGateIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="India Gate - Delhi">
    <path d="M4 20h16" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M6 20V8l6-6 6 6v12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 8h12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M9 20v-8h6v8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 5h4v3h-4z" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Taj Mahal (Agra)
export const TajMahalIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Taj Mahal - Agra">
    <path d="M2 20h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M4 20v-4h16v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M6 16v-4c0-3.3 2.7-6 6-6s6 2.7 6 6v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M12 6V3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="12" cy="2" r="1" fill={props.color || 'currentColor'} />
    <path d="M9 16v-3a3 3 0 016 0v3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    {/* Minarets */}
    <path d="M2 16v-6l1-2v8M22 16v-6l-1-2v8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Charminar (Hyderabad)
export const CharminarIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Charminar - Hyderabad">
    <path d="M2 22h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <rect x="4" y="10" width="16" height="12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    {/* Four minarets */}
    <path d="M4 10V4l2-2v8M20 10V4l-2-2v8" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M8 10V6l1-1v5M16 10V6l-1-1v5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Central arch */}
    <path d="M9 22v-6a3 3 0 016 0v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
  </IconWrapper>
);

// Rajasthani Turban with Mustache
export const TurbanIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Rajasthani Turban">
    <ellipse cx="12" cy="8" rx="8" ry="5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M4 8c0 3 3 5 8 5s8-2 8-5" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M8 5c2-2 6-2 8 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Mustache */}
    <path d="M6 18c2-2 4-1 6 0 2-1 4-2 6 0" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="9" cy="15" r="1" fill={props.color || 'currentColor'} />
    <circle cx="15" cy="15" r="1" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Kerala Snake Boat
export const SnakeBoatIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Kerala Snake Boat">
    <path d="M2 14c0 0 2 4 10 4s10-4 10-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M4 14v-4c0-2 2-4 4-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <path d="M20 14v-4c0-2-2-4-4-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Rowers */}
    <path d="M7 10v4M10 9v5M14 9v5M17 10v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Snake head */}
    <path d="M4 6c-1-2 0-4 2-4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="6" cy="3" r="1" fill={props.color || 'currentColor'} />
  </IconWrapper>
);

// Gateway of India (Mumbai)
export const GatewayIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} title="Gateway of India - Mumbai">
    <path d="M2 22h20" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    {/* Main structure */}
    <path d="M4 22V10h16v12" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    {/* Central dome */}
    <path d="M8 10V6a4 4 0 018 0v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    {/* Top finial */}
    <path d="M12 6V3" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
    <circle cx="12" cy="2" r="1" fill={props.color || 'currentColor'} />
    {/* Arches */}
    <path d="M7 22v-6a3 3 0 016 0v6" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    <path d="M13 22v-4a2 2 0 014 0v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} />
    {/* Side towers */}
    <path d="M4 10V8l1-2v4M20 10V8l-1-2v4" stroke={props.color || 'currentColor'} strokeWidth={props.strokeWidth || 2} strokeLinecap="round" />
  </IconWrapper>
);

// Export all landmark icons
export const landmarkIcons = {
  'india-gate': IndiaGateIcon,
  'taj-mahal': TajMahalIcon,
  'charminar': CharminarIcon,
  'turban': TurbanIcon,
  'snake-boat': SnakeBoatIcon,
  'gateway': GatewayIcon,
};

export type LandmarkIconName = keyof typeof landmarkIcons;
