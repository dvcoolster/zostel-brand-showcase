import React from 'react';

interface PatternProps {
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
  asBackground?: boolean;
}

/**
 * Gond Wave Pattern - Fish scale/scallop waves (Gond art style)
 * Brand Manual Page 35
 */
export const GondWavePattern: React.FC<PatternProps> = ({
  width = 200,
  height = 200,
  className = '',
  animated = false,
  asBackground = false,
}) => {
  const patternId = `gond-wave-${Math.random().toString(36).substr(2, 9)}`;

  if (asBackground) {
    return (
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <pattern id={patternId} x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M0,20 Q10,0 20,20 Q30,0 40,20"
              stroke="#E07850"
              strokeWidth="2"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animated && (
        <style>
          {`
            @keyframes wave-flow {
              0% { transform: translateX(0); }
              100% { transform: translateX(-20px); }
            }
            .gond-waves { animation: wave-flow 2s linear infinite; }
          `}
        </style>
      )}

      {/* Background - terracotta/coral tint */}
      <rect width="200" height="200" fill="#FFF5F0" />

      {/* Fish scale/scallop wave pattern */}
      <g className={animated ? 'gond-waves' : ''} stroke="#E07850" strokeWidth="2.5" fill="none">
        {/* Row 1 */}
        <path d="M-20,20 Q-10,0 0,20 Q10,0 20,20 Q30,0 40,20 Q50,0 60,20 Q70,0 80,20 Q90,0 100,20 Q110,0 120,20 Q130,0 140,20 Q150,0 160,20 Q170,0 180,20 Q190,0 200,20 Q210,0 220,20" />

        {/* Row 2 - offset */}
        <path d="M-10,40 Q0,20 10,40 Q20,20 30,40 Q40,20 50,40 Q60,20 70,40 Q80,20 90,40 Q100,20 110,40 Q120,20 130,40 Q140,20 150,40 Q160,20 170,40 Q180,20 190,40 Q200,20 210,40" />

        {/* Row 3 */}
        <path d="M-20,60 Q-10,40 0,60 Q10,40 20,60 Q30,40 40,60 Q50,40 60,60 Q70,40 80,60 Q90,40 100,60 Q110,40 120,60 Q130,40 140,60 Q150,40 160,60 Q170,40 180,60 Q190,40 200,60 Q210,40 220,60" />

        {/* Row 4 - offset */}
        <path d="M-10,80 Q0,60 10,80 Q20,60 30,80 Q40,60 50,80 Q60,60 70,80 Q80,60 90,80 Q100,60 110,80 Q120,60 130,80 Q140,60 150,80 Q160,60 170,80 Q180,60 190,80 Q200,60 210,80" />

        {/* Row 5 */}
        <path d="M-20,100 Q-10,80 0,100 Q10,80 20,100 Q30,80 40,100 Q50,80 60,100 Q70,80 80,100 Q90,80 100,100 Q110,80 120,100 Q130,80 140,100 Q150,80 160,100 Q170,80 180,100 Q190,80 200,100 Q210,80 220,100" />

        {/* Row 6 - offset */}
        <path d="M-10,120 Q0,100 10,120 Q20,100 30,120 Q40,100 50,120 Q60,100 70,120 Q80,100 90,120 Q100,100 110,120 Q120,100 130,120 Q140,100 150,120 Q160,100 170,120 Q180,100 190,120 Q200,100 210,120" />

        {/* Row 7 */}
        <path d="M-20,140 Q-10,120 0,140 Q10,120 20,140 Q30,120 40,140 Q50,120 60,140 Q70,120 80,140 Q90,120 100,140 Q110,120 120,140 Q130,120 140,140 Q150,120 160,140 Q170,120 180,140 Q190,120 200,140 Q210,120 220,140" />

        {/* Row 8 - offset */}
        <path d="M-10,160 Q0,140 10,160 Q20,140 30,160 Q40,140 50,160 Q60,140 70,160 Q80,140 90,160 Q100,140 110,160 Q120,140 130,160 Q140,140 150,160 Q160,140 170,160 Q180,140 190,160 Q200,140 210,160" />

        {/* Row 9 */}
        <path d="M-20,180 Q-10,160 0,180 Q10,160 20,180 Q30,160 40,180 Q50,160 60,180 Q70,160 80,180 Q90,160 100,180 Q110,160 120,180 Q130,160 140,180 Q150,160 160,180 Q170,160 180,180 Q190,160 200,180 Q210,160 220,180" />

        {/* Row 10 - offset */}
        <path d="M-10,200 Q0,180 10,200 Q20,180 30,200 Q40,180 50,200 Q60,180 70,200 Q80,180 90,200 Q100,180 110,200 Q120,180 130,200 Q140,180 150,200 Q160,180 170,200 Q180,180 190,200 Q200,180 210,200" />
      </g>
    </svg>
  );
};

export default GondWavePattern;
