'use client';

import React, { useState, useEffect } from 'react';
import { SunRadiant } from '../illustrations/celestial/SunRadiant';
import { MoonDotted } from '../illustrations/celestial/MoonDotted';
import { ValleyMountains } from '../illustrations/nature/ValleyMountains';
import { FieldPines } from '../illustrations/nature/FieldPines';
import { ZostelHostel } from '../illustrations/buildings/ZostelHostel';
import { TentSimple } from '../illustrations/backpacking/TentSimple';
import { Campfire } from '../illustrations/Campfire';
import { Backpacker } from '../illustrations/Backpacker';
import { BackpackerSitting } from '../illustrations/people/BackpackerSitting';
import { IconHotAirBalloon } from '../illustrations/icons/IconHotAirBalloon';

interface MountainSceneProps {
  className?: string;
  forceMode?: 'day' | 'night' | null; // For testing/preview
}

/**
 * Get current hour in Indian Standard Time (IST = UTC+5:30)
 */
const getISTHour = (): number => {
  const now = new Date();
  const istOffset = 5.5 * 60; // IST is UTC+5:30 in minutes
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + istOffset * 60000);
  return ist.getHours();
};

/**
 * Determine if it's daytime in India (6 AM - 6 PM)
 */
const isDayTimeInIndia = (): boolean => {
  const hour = getISTHour();
  return hour >= 6 && hour < 18;
};

/**
 * MountainScene - Interactive day/night scene
 * Changes automatically based on Indian Standard Time
 */
export const MountainScene: React.FC<MountainSceneProps> = ({
  className = '',
  forceMode = null,
}) => {
  const [isDay, setIsDay] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      if (forceMode) {
        setIsDay(forceMode === 'day');
      } else {
        setIsDay(isDayTimeInIndia());
      }
    };

    updateTime();

    // Update every minute
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [forceMode]);

  // SSR placeholder
  if (!mounted) {
    return (
      <div className={`relative w-full h-screen bg-gradient-to-b from-sky-400 to-sky-200 ${className}`} />
    );
  }

  // Sky gradient colors
  const skyGradient = isDay
    ? 'from-sky-400 via-sky-300 to-amber-100'
    : 'from-slate-900 via-indigo-950 to-slate-800';

  return (
    <div
      className={`relative w-full h-screen overflow-hidden transition-all duration-1000 ${className}`}
      style={{
        background: isDay
          ? 'linear-gradient(to bottom, #87CEEB 0%, #98D8C8 40%, #FFE4B5 80%, #F4A460 100%)'
          : 'linear-gradient(to bottom, #0a0a1a 0%, #1a1a3a 40%, #2a2a4a 70%, #1a1a2a 100%)',
      }}
    >
      {/* Stars (night only) */}
      {!isDay && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 50 + '%',
                animationDelay: Math.random() * 3 + 's',
                animationDuration: 2 + Math.random() * 2 + 's',
                opacity: Math.random() * 0.5 + 0.5,
              }}
            />
          ))}
        </div>
      )}

      {/* Sun or Moon */}
      <div className="absolute top-8 right-12 md:top-16 md:right-24 transition-all duration-1000">
        {isDay ? (
          <SunRadiant size={100} className="md:w-32 md:h-32" animated />
        ) : (
          <MoonDotted size={80} className="md:w-24 md:h-24" animated />
        )}
      </div>

      {/* Hot Air Balloon (day only) */}
      {isDay && (
        <div className="absolute top-24 left-16 md:top-32 md:left-32 animate-bounce" style={{ animationDuration: '6s' }}>
          <IconHotAirBalloon size={60} className="md:w-20 md:h-20" />
        </div>
      )}

      {/* Distant Mountains */}
      <div className="absolute bottom-[35%] left-0 right-0 flex justify-center">
        <ValleyMountains
          width={1200}
          height={300}
          className="w-full max-w-none opacity-90"
        />
      </div>

      {/* Mid-ground Trees (left side) */}
      <div className="absolute bottom-[25%] left-0 w-1/3">
        <FieldPines width={400} height={200} className="w-full" />
      </div>

      {/* Mid-ground Trees (right side) */}
      <div className="absolute bottom-[25%] right-0 w-1/3 transform scale-x-[-1]">
        <FieldPines width={400} height={200} className="w-full" />
      </div>

      {/* Zostel Hostel Building */}
      <div className="absolute bottom-[18%] left-1/2 transform -translate-x-1/2">
        <ZostelHostel
          width={280}
          height={210}
          variant={isDay ? 'day' : 'night'}
          animated={!isDay}
        />
      </div>

      {/* Ground/Grass */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[20%]"
        style={{
          background: isDay
            ? 'linear-gradient(to bottom, #228B22 0%, #1a6b1a 50%, #145214 100%)'
            : 'linear-gradient(to bottom, #1a3a1a 0%, #0f2a0f 50%, #0a1a0a 100%)',
        }}
      />

      {/* Foreground Elements */}
      <div className="absolute bottom-[8%] left-0 right-0 flex justify-center items-end gap-4 md:gap-8">
        {/* Tent */}
        <div className="transform scale-75 md:scale-100">
          <TentSimple size={80} className="opacity-90" />
        </div>

        {/* Campfire (more prominent at night) */}
        <div className={`transform scale-75 md:scale-100 ${!isDay ? 'scale-110' : ''}`}>
          <Campfire animated={true} />
        </div>

        {/* Another Tent */}
        <div className="transform scale-75 md:scale-100 scale-x-[-1]">
          <TentSimple size={80} className="opacity-90" />
        </div>
      </div>

      {/* Backpackers */}
      {isDay ? (
        <>
          {/* Day: Walking backpackers */}
          <div className="absolute bottom-[10%] left-[10%] transform scale-75 md:scale-100 animate-pulse" style={{ animationDuration: '4s' }}>
            <Backpacker />
          </div>
          <div className="absolute bottom-[12%] right-[15%] transform scale-75 md:scale-100 scale-x-[-1]">
            <Backpacker />
          </div>
        </>
      ) : (
        <>
          {/* Night: Sitting backpackers around fire */}
          <div className="absolute bottom-[8%] left-[30%] md:left-[35%] transform scale-75 md:scale-100">
            <BackpackerSitting size={50} variant="relaxed" facing="right" />
          </div>
          <div className="absolute bottom-[8%] right-[30%] md:right-[35%] transform scale-75 md:scale-100">
            <BackpackerSitting size={50} variant="guitar" facing="left" />
          </div>
        </>
      )}

      {/* Campfire Glow (night only) */}
      {!isDay && (
        <div
          className="absolute bottom-[12%] left-1/2 transform -translate-x-1/2 w-48 h-32 rounded-full pointer-events-none animate-pulse"
          style={{
            background: 'radial-gradient(ellipse, rgba(255, 150, 50, 0.4) 0%, rgba(255, 100, 0, 0.2) 40%, transparent 70%)',
            animationDuration: '2s',
          }}
        />
      )}

      {/* Time indicator (subtle) */}
      <div className="absolute bottom-4 right-4 text-xs opacity-50" style={{ color: isDay ? '#333' : '#fff' }}>
        {isDay ? 'Day in India' : 'Night in India'} (IST)
      </div>
    </div>
  );
};

export default MountainScene;
