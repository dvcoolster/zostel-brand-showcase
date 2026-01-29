import React, { useMemo } from 'react';
import { ControlledLottiePlayer } from './lottie/LottiePlayer';
import {
  createLogoAssemblyAnimation,
  createLogoPulseAnimation,
  createLogoRotateAnimation,
  createIconBounceAnimation,
  createStaggeredRevealAnimation,
  createWaveAnimation,
  createCompassSpinAnimation,
} from '../lib/lottie-builder';
import { ZostelSymbol } from './brand/Logo';

interface AnimationsShowcaseProps {
  className?: string;
}

const AnimationsShowcase: React.FC<AnimationsShowcaseProps> = ({ className = '' }) => {
  // Generate animation data
  const logoAssembly = useMemo(() => createLogoAssemblyAnimation(), []);
  const logoPulse = useMemo(() => createLogoPulseAnimation(), []);
  const logoRotate = useMemo(() => createLogoRotateAnimation(), []);
  const iconBounce = useMemo(() => createIconBounceAnimation(), []);
  const staggeredReveal = useMemo(() => createStaggeredRevealAnimation(), []);
  const wave = useMemo(() => createWaveAnimation(), []);
  const compassSpin = useMemo(() => createCompassSpinAnimation(), []);

  const lottieAnimations = [
    {
      name: 'Logo Assembly',
      description: 'Six chevrons fly in from their directions to form the star',
      duration: '1.5s',
      loop: false,
      data: logoAssembly,
    },
    {
      name: 'Logo Pulse',
      description: 'Gentle breathing effect for ambient brand presence',
      duration: '2s',
      loop: true,
      data: logoPulse,
    },
    {
      name: 'Logo Rotate',
      description: 'Slow continuous rotation for loading states',
      duration: '8s',
      loop: true,
      data: logoRotate,
    },
    {
      name: 'Icon Bounce',
      description: 'Bouncy entrance effect for icons and elements',
      duration: '0.6s',
      loop: false,
      data: iconBounce,
    },
    {
      name: 'Staggered Reveal',
      description: 'Words appearing one after another with offset',
      duration: '1.5s',
      loop: false,
      data: staggeredReveal,
    },
    {
      name: 'Wave',
      description: 'Flowing wave pattern for water/nature themes',
      duration: '2s',
      loop: true,
      data: wave,
    },
    {
      name: 'Compass Spin',
      description: 'Compass needle finding north with overshoot',
      duration: '1.2s',
      loop: false,
      data: compassSpin,
    },
  ];

  const cssAnimations = [
    {
      name: 'Pulse',
      className: 'animate-zostel-pulse',
      description: 'Scale pulse effect',
    },
    {
      name: 'Float',
      className: 'animate-zostel-float',
      description: 'Gentle floating motion',
    },
    {
      name: 'Rotate',
      className: 'animate-zostel-rotate',
      description: 'Continuous rotation',
    },
    {
      name: 'Fade Up',
      className: 'animate-zostel-fade-up',
      description: 'Fade in from below',
    },
  ];

  return (
    <div className={className}>
      {/* Lottie Animations */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-zostel-grey mb-8">
          Lottie Animations
        </h2>
        <p className="text-zostel-grey/70 mb-8">
          Programmatically generated Lottie animations for rich, performant motion.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {lottieAnimations.map((anim) => (
            <div
              key={anim.name}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="bg-zostel-beige/50 rounded-xl p-8 mb-4 flex items-center justify-center">
                <ControlledLottiePlayer
                  animationData={anim.data}
                  loop={anim.loop}
                  autoplay={true}
                  style={{ width: 120, height: 120 }}
                  showControls
                />
              </div>
              <h3 className="text-lg font-bold text-zostel-grey">{anim.name}</h3>
              <p className="text-sm text-zostel-grey/60 mt-1">{anim.description}</p>
              <div className="flex items-center gap-4 mt-3 text-xs">
                <span className="text-zostel-orange font-bold">{anim.duration}</span>
                <span className="text-zostel-grey/50">
                  {anim.loop ? 'Looping' : 'One-shot'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Animations */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-zostel-grey mb-8">
          CSS Animations
        </h2>
        <p className="text-zostel-grey/70 mb-8">
          Lightweight CSS-based animations for common UI interactions.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {cssAnimations.map((anim) => (
            <div
              key={anim.name}
              className="bg-white rounded-xl p-6 text-center"
            >
              <div className="h-24 flex items-center justify-center mb-4">
                <div className={anim.className}>
                  <ZostelSymbol size={48} color="#f15824" />
                </div>
              </div>
              <h4 className="font-bold text-zostel-grey">{anim.name}</h4>
              <p className="text-xs text-zostel-grey/60 mt-1">{anim.description}</p>
              <code className="text-xs bg-zostel-beige px-2 py-1 rounded mt-2 inline-block">
                {anim.className}
              </code>
            </div>
          ))}
        </div>
      </div>

      {/* Hover Effects */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-zostel-grey mb-8">
          Hover Effects
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 zostel-hover-lift cursor-pointer">
            <ZostelSymbol size={40} color="#f15824" />
            <h4 className="font-bold text-zostel-grey mt-4">Hover Lift</h4>
            <p className="text-xs text-zostel-grey/60">Elevates on hover</p>
            <code className="text-xs bg-zostel-beige px-2 py-1 rounded mt-2 inline-block">
              zostel-hover-lift
            </code>
          </div>

          <div className="bg-zostel-orange rounded-xl p-6 zostel-hover-glow cursor-pointer text-white">
            <ZostelSymbol size={40} color="#FFFFFF" />
            <h4 className="font-bold mt-4">Hover Glow</h4>
            <p className="text-xs text-white/70">Glows on hover</p>
            <code className="text-xs bg-white/20 px-2 py-1 rounded mt-2 inline-block">
              zostel-hover-glow
            </code>
          </div>

          <div className="bg-zostel-grey rounded-xl p-6 cursor-pointer text-white transition-transform hover:scale-105">
            <ZostelSymbol size={40} color="#FFFFFF" />
            <h4 className="font-bold mt-4">Scale</h4>
            <p className="text-xs text-white/70">Scales on hover</p>
            <code className="text-xs bg-white/20 px-2 py-1 rounded mt-2 inline-block">
              hover:scale-105
            </code>
          </div>
        </div>
      </div>

      {/* Staggered Animation Example */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-zostel-grey mb-8">
          Staggered Entrance
        </h2>

        <div className="flex flex-wrap gap-4 justify-center">
          {['RUN', 'CLIMB', 'CHASE', 'LAUGH'].map((word, index) => (
            <span
              key={word}
              className={`text-5xl font-extrabold text-zostel-orange animate-zostel-fade-up delay-${(index + 1) * 100}`}
              style={{
                opacity: 0,
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards',
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div className="mt-8 bg-zostel-grey text-white rounded-xl p-6">
          <pre className="text-sm overflow-x-auto">
            <code>{`// Staggered animation with delays
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }`}</code>
          </pre>
        </div>
      </div>

      {/* Usage Code */}
      <div className="bg-zostel-grey text-white rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-4">Usage</h3>
        <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`// Import Lottie animation generators
import { createLogoAssemblyAnimation } from './lib/lottie-builder';
import { LottiePlayer } from './components/lottie/LottiePlayer';

// Generate animation data
const animationData = createLogoAssemblyAnimation();

// Render
<LottiePlayer
  animationData={animationData}
  loop={false}
  autoplay={true}
/>

// CSS animation classes
<div className="animate-zostel-pulse">...</div>
<div className="animate-zostel-float">...</div>
<div className="zostel-hover-lift">...</div>`}</code>
        </pre>
      </div>
    </div>
  );
};

export default AnimationsShowcase;
