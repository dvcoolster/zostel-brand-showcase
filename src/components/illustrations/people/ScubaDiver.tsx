import React from 'react';

interface PeopleProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Scuba Diver - Swimming diver with tank
 * Brand Manual Page 36
 */
export const ScubaDiver: React.FC<PeopleProps> = ({
  size = 120,
  className = '',
  animated = false,
}) => (
  <svg
    width={size}
    height={size * 0.7}
    viewBox="0 0 150 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {animated && (
      <style>
        {`
          @keyframes swim {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-3px) rotate(2deg); }
            75% { transform: translateY(3px) rotate(-2deg); }
          }
          @keyframes kick {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(15deg); }
          }
          @keyframes bubbles {
            0% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
          }
          .diver-body { animation: swim 2s ease-in-out infinite; }
          .fin-top { animation: kick 0.5s ease-in-out infinite; transform-origin: 130px 55px; }
          .fin-bottom { animation: kick 0.5s ease-in-out 0.25s infinite; transform-origin: 130px 65px; }
          .bubble { animation: bubbles 2s ease-out infinite; }
        `}
      </style>
    )}

    {/* Bubbles */}
    <g className={animated ? 'bubble' : ''}>
      <circle cx="25" cy="35" r="3" fill="#99DDFF" opacity="0.7" />
      <circle cx="20" cy="28" r="2" fill="#99DDFF" opacity="0.5" />
      <circle cx="30" cy="25" r="2.5" fill="#99DDFF" opacity="0.6" />
    </g>

    <g className={animated ? 'diver-body' : ''}>
      {/* Head with mask */}
      <circle cx="35" cy="50" r="12" fill="#2b2b2a" />

      {/* Diving mask */}
      <ellipse cx="30" cy="48" rx="8" ry="6" fill="#0066CC" opacity="0.8" />
      <ellipse cx="30" cy="48" rx="5" ry="4" fill="#99DDFF" />

      {/* Snorkel/regulator */}
      <path
        d="M38,55 Q42,58 45,55 Q50,50 48,45"
        stroke="#2b2b2a"
        strokeWidth="3"
        fill="none"
      />

      {/* Body - horizontal swimming position */}
      <ellipse cx="70" cy="55" rx="25" ry="12" fill="#2b2b2a" />

      {/* Tank - blue */}
      <rect x="55" y="35" width="30" height="15" rx="5" fill="#0066CC" />
      <rect x="60" y="32" width="5" height="5" rx="2" fill="#2b2b2a" />
      <rect x="75" y="32" width="5" height="5" rx="2" fill="#2b2b2a" />

      {/* Tank straps */}
      <line x1="60" y1="50" x2="60" y2="60" stroke="#0066CC" strokeWidth="2" />
      <line x1="80" y1="50" x2="80" y2="60" stroke="#0066CC" strokeWidth="2" />

      {/* Arms extended forward */}
      <path
        d="M45,55 Q35,50 25,55"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Hands */}
      <circle cx="22" cy="56" r="5" fill="#2b2b2a" />

      {/* Legs */}
      <path
        d="M95,52 Q115,48 130,52"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        className={animated ? 'fin-top' : ''}
      />
      <path
        d="M95,58 Q115,62 130,58"
        stroke="#2b2b2a"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        className={animated ? 'fin-bottom' : ''}
      />

      {/* Fins */}
      <path
        d="M125,50 Q140,45 145,50 Q140,55 125,54"
        fill="#0066CC"
        className={animated ? 'fin-top' : ''}
      />
      <path
        d="M125,56 Q140,51 145,56 Q140,61 125,60"
        fill="#0066CC"
        className={animated ? 'fin-bottom' : ''}
      />
    </g>
  </svg>
);

export default ScubaDiver;
