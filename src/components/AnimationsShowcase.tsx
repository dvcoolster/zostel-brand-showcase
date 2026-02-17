import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ControlledLottiePlayer } from './lottie/LottiePlayer';
import {
  createLogoAssemblyAnimation,
  createLogoPulseAnimation,
  createLogoRotateAnimation,
  createLogoDrawAnimation,
  createIconBounceAnimation,
  createStaggeredRevealAnimation,
  createWaveAnimation,
  createCompassSpinAnimation,
  createCampfireAnimation,
  createTreeSwayAnimation,
  createSunRaysAnimation,
  createBirdFlightAnimation,
  createMountainParallaxAnimation,
  createGondFlowAnimation,
  createKhovarPulseAnimation,
  createRainAnimation,
  createSnowAnimation,
  createLoadingSpinnerAnimation,
  createConfettiBurstAnimation,
  createPathDrawAnimation,
  createBackpackBounceAnimation,
  createStarTwinkleAnimation,
  createZManFlyingAnimation,
} from '../lib/lottie-builder';
import {
  springs,
  fadeUpVariants,
  scaleBounceVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverVariants,
} from '../lib/animation-presets';
import {
  ScrollReveal,
  StaggerList,
  StaggerItem,
  InteractiveCard,
  Floating,
  TapBounce,
  CountUp,
  TextReveal,
} from './motion/MotionWrappers';
import { ZostelSymbol } from './brand/Logo';

interface AnimationsShowcaseProps {
  className?: string;
}

const AnimationsShowcase: React.FC<AnimationsShowcaseProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<'lottie' | 'css' | 'framer' | 'presets'>('lottie');

  // Generate animation data
  const logoAssembly = useMemo(() => createLogoAssemblyAnimation(), []);
  const logoPulse = useMemo(() => createLogoPulseAnimation(), []);
  const logoRotate = useMemo(() => createLogoRotateAnimation(), []);
  const logoDraw = useMemo(() => createLogoDrawAnimation(), []);
  const iconBounce = useMemo(() => createIconBounceAnimation(), []);
  const staggeredReveal = useMemo(() => createStaggeredRevealAnimation(), []);
  const wave = useMemo(() => createWaveAnimation(), []);
  const compassSpin = useMemo(() => createCompassSpinAnimation(), []);
  const campfire = useMemo(() => createCampfireAnimation(), []);
  const treeSway = useMemo(() => createTreeSwayAnimation(), []);
  const sunRays = useMemo(() => createSunRaysAnimation(), []);
  const birdFlight = useMemo(() => createBirdFlightAnimation(), []);
  const mountainParallax = useMemo(() => createMountainParallaxAnimation(), []);
  const gondFlow = useMemo(() => createGondFlowAnimation(), []);
  const khovarPulse = useMemo(() => createKhovarPulseAnimation(), []);
  const rain = useMemo(() => createRainAnimation(), []);
  const snow = useMemo(() => createSnowAnimation(), []);
  const loadingSpinner = useMemo(() => createLoadingSpinnerAnimation(), []);
  const confettiBurst = useMemo(() => createConfettiBurstAnimation(), []);
  const pathDraw = useMemo(() => createPathDrawAnimation(), []);
  const backpackBounce = useMemo(() => createBackpackBounceAnimation(), []);
  const starTwinkle = useMemo(() => createStarTwinkleAnimation(), []);
  const zManFlying = useMemo(() => createZManFlyingAnimation(), []);

  const lottieAnimations = [
    { name: 'Logo Assembly', description: 'Star scales up with bounce and rotation', duration: '1.5s', loop: false, data: logoAssembly, category: 'Logo' },
    { name: 'Logo Pulse', description: 'Gentle breathing effect for ambient presence', duration: '2s', loop: true, data: logoPulse, category: 'Logo' },
    { name: 'Logo Rotate', description: 'Continuous rotation for loading states', duration: '8s', loop: true, data: logoRotate, category: 'Logo' },
    { name: 'Logo Draw', description: 'Stroke reveal with fill fade-in', duration: '2s', loop: false, data: logoDraw, category: 'Logo' },
    { name: 'Icon Bounce', description: 'Bouncy entrance for icons', duration: '0.6s', loop: false, data: iconBounce, category: 'UI' },
    { name: 'Staggered Reveal', description: 'Sequential word appearance', duration: '1.5s', loop: false, data: staggeredReveal, category: 'UI' },
    { name: 'Loading Spinner', description: 'Brand-styled rotating dots', duration: '1.2s', loop: true, data: loadingSpinner, category: 'UI' },
    { name: 'Confetti Burst', description: 'Brand-colored celebration', duration: '2s', loop: false, data: confettiBurst, category: 'UI' },
    { name: 'Wave', description: 'Flowing wave for water themes', duration: '2s', loop: true, data: wave, category: 'Nature' },
    { name: 'Campfire', description: 'Flickering flames', duration: '1s', loop: true, data: campfire, category: 'Nature' },
    { name: 'Tree Sway', description: 'Wind-blown tree motion', duration: '3s', loop: true, data: treeSway, category: 'Nature' },
    { name: 'Sun Rays', description: 'Rotating sun with pulsing rays', duration: '4s', loop: true, data: sunRays, category: 'Nature' },
    { name: 'Bird Flight', description: 'Flock taking off and flying', duration: '2s', loop: false, data: birdFlight, category: 'Nature' },
    { name: 'Mountain Parallax', description: 'Layered mountain depth reveal', duration: '1.5s', loop: false, data: mountainParallax, category: 'Nature' },
    { name: 'Star Twinkle', description: 'Night sky twinkling stars', duration: '4s', loop: true, data: starTwinkle, category: 'Nature' },
    { name: 'Rain', description: 'Gentle rain drops falling', duration: '1.5s', loop: true, data: rain, category: 'Weather' },
    { name: 'Snow', description: 'Snowflakes drifting down', duration: '3s', loop: true, data: snow, category: 'Weather' },
    { name: 'Compass Spin', description: 'Needle finding north', duration: '1.2s', loop: false, data: compassSpin, category: 'Travel' },
    { name: 'Path Draw', description: 'Travel route with waypoints', duration: '2.5s', loop: false, data: pathDraw, category: 'Travel' },
    { name: 'Backpack Bounce', description: 'Spring physics entrance', duration: '1s', loop: false, data: backpackBounce, category: 'Travel' },
    { name: 'Gond Flow', description: 'Traditional Indian art pattern', duration: '3s', loop: true, data: gondFlow, category: 'Pattern' },
    { name: 'Khovar Pulse', description: 'Expanding concentric circles', duration: '2s', loop: true, data: khovarPulse, category: 'Pattern' },
    { name: 'Z-Man Flying', description: 'Mascot superhero flying', duration: '2s', loop: false, data: zManFlying, category: 'Mascot' },
  ];

  const cssAnimations = [
    { name: 'Pulse', className: 'animate-zostel-pulse', description: 'Gentle scale pulse' },
    { name: 'Float', className: 'animate-zostel-float', description: 'Floating bob motion' },
    { name: 'Rotate', className: 'animate-zostel-rotate', description: 'Continuous rotation' },
    { name: 'Fade Up', className: 'animate-zostel-fade-up', description: 'Fade in from below' },
    { name: 'Bounce', className: 'animate-zostel-bounce', description: 'Vertical bounce' },
    { name: 'Bounce In', className: 'animate-zostel-bounce-in', description: 'Scale bounce entrance' },
    { name: 'Shake', className: 'animate-zostel-shake', description: 'Horizontal shake' },
    { name: 'Elastic', className: 'animate-zostel-elastic', description: 'Elastic snap entrance' },
    { name: 'Wiggle', className: 'animate-zostel-wiggle', description: 'Rotation wiggle' },
    { name: 'Scale Up', className: 'animate-zostel-scale-up', description: 'Scale from small' },
    { name: 'Flip X', className: 'animate-zostel-flip-x', description: '3D X-axis flip' },
    { name: 'Flip Y', className: 'animate-zostel-flip-y', description: '3D Y-axis flip' },
    { name: 'Morph', className: 'animate-zostel-morph', description: 'Blob shape morph' },
    { name: 'Glow Pulse', className: 'animate-zostel-glow-pulse', description: 'Glowing pulse effect' },
    { name: 'Heartbeat', className: 'animate-zostel-heartbeat', description: 'Double-beat pulse' },
    { name: 'Rubber Band', className: 'animate-zostel-rubber-band', description: 'Squash and stretch' },
    { name: 'Swing', className: 'animate-zostel-swing', description: 'Pendulum swing' },
    { name: 'Shimmer', className: 'animate-zostel-shimmer', description: 'Loading shimmer' },
    { name: 'Spin Slow', className: 'animate-zostel-spin-slow', description: 'Very slow rotation' },
    { name: 'Ping', className: 'animate-zostel-ping', description: 'Expanding ping ring' },
  ];

  const categoryColors: Record<string, string> = {
    Logo: 'bg-zostel-orange',
    UI: 'bg-water-3',
    Nature: 'bg-field-2',
    Weather: 'bg-water-1',
    Travel: 'bg-flower-1',
    Pattern: 'bg-valley-1',
    Mascot: 'bg-sunny-1',
  };

  const [lottieCategoryFilter, setLottieCategoryFilter] = useState('All');
  const lottieCategories = ['All', ...new Set(lottieAnimations.map(a => a.category))];

  const filteredLottie = lottieCategoryFilter === 'All'
    ? lottieAnimations
    : lottieAnimations.filter(a => a.category === lottieCategoryFilter);

  const tabs = [
    { id: 'lottie' as const, label: 'Lottie Animations', count: lottieAnimations.length },
    { id: 'css' as const, label: 'CSS Animations', count: cssAnimations.length },
    { id: 'framer' as const, label: 'Framer Motion', count: 8 },
    { id: 'presets' as const, label: 'Presets & Springs', count: 7 },
  ];

  return (
    <div className={className}>
      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-zostel-orange"><CountUp to={23} suffix="+" /></div>
          <div className="text-sm text-zostel-grey/60">Lottie Animations</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-water-3"><CountUp to={20} suffix="+" /></div>
          <div className="text-sm text-zostel-grey/60">CSS Animations</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-field-2"><CountUp to={12} suffix="+" /></div>
          <div className="text-sm text-zostel-grey/60">Motion Components</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
          <div className="text-3xl font-bold text-valley-1"><CountUp to={7} /></div>
          <div className="text-sm text-zostel-grey/60">Spring Presets</div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex flex-wrap gap-2 mb-10 border-b border-zostel-grey/10 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === tab.id
                ? 'bg-zostel-orange text-white shadow-md'
                : 'bg-white text-zostel-grey hover:bg-zostel-beige'
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
              activeTab === tab.id ? 'bg-white/20' : 'bg-zostel-beige'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* ====== LOTTIE TAB ====== */}
      {activeTab === 'lottie' && (
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-zostel-grey">Lottie Animations</h2>
              <p className="text-zostel-grey/60 mt-1">Programmatic Lottie JSON generators for rich, performant motion.</p>
            </div>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {lottieCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setLottieCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  lottieCategoryFilter === cat
                    ? 'bg-zostel-grey text-white'
                    : 'bg-zostel-beige text-zostel-grey hover:bg-zostel-grey/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {filteredLottie.map((anim) => (
              <div key={anim.name} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-zostel-beige/50 rounded-xl p-6 mb-4 flex items-center justify-center">
                  <ControlledLottiePlayer
                    animationData={anim.data}
                    loop={anim.loop}
                    autoplay={true}
                    style={{ width: 100, height: 100 }}
                    showControls
                  />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${categoryColors[anim.category] || 'bg-zostel-grey'}`}>
                    {anim.category}
                  </span>
                  <h3 className="text-sm font-bold text-zostel-grey">{anim.name}</h3>
                </div>
                <p className="text-xs text-zostel-grey/50">{anim.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="text-zostel-orange font-bold">{anim.duration}</span>
                  <span className="text-zostel-grey/40">{anim.loop ? 'Loop' : 'One-shot'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ====== CSS TAB ====== */}
      {activeTab === 'css' && (
        <div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-zostel-grey">CSS Animations</h2>
            <p className="text-zostel-grey/60 mt-1">Lightweight CSS-based animations for UI interactions. Zero JS overhead.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {cssAnimations.map((anim) => (
              <div key={anim.name} className="bg-white rounded-xl p-4 text-center group">
                <div className="h-20 flex items-center justify-center mb-3">
                  <div className={anim.className} key={anim.name}>
                    <ZostelSymbol size={36} color="#f15824" />
                  </div>
                </div>
                <h4 className="font-bold text-sm text-zostel-grey">{anim.name}</h4>
                <p className="text-[10px] text-zostel-grey/50 mt-0.5">{anim.description}</p>
                <code className="text-[10px] bg-zostel-beige px-2 py-0.5 rounded mt-2 inline-block text-zostel-grey/70">
                  {anim.className}
                </code>
              </div>
            ))}
          </div>

          {/* Typewriter demo */}
          <div className="mt-10 bg-white rounded-2xl p-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-4">Typewriter Effect</h3>
            <div className="text-2xl font-bold text-zostel-orange animate-zostel-typewriter">
              LIVE IT. NOW. - Zostel
            </div>
            <code className="text-xs bg-zostel-beige px-3 py-1 rounded mt-4 inline-block">
              animate-zostel-typewriter
            </code>
          </div>

          {/* Gradient shift demo */}
          <div className="mt-6 bg-white rounded-2xl p-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-4">Gradient Shift</h3>
            <div className="h-16 rounded-xl gradient-sunset animate-zostel-gradient-shift" />
            <code className="text-xs bg-zostel-beige px-3 py-1 rounded mt-4 inline-block">
              gradient-sunset animate-zostel-gradient-shift
            </code>
          </div>

          {/* Staggered entrance demo */}
          <div className="mt-6 bg-white rounded-2xl p-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-4">Staggered Entrance</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {['RUN', 'CLIMB', 'CHASE', 'LAUGH'].map((word, index) => (
                <span
                  key={word}
                  className="text-4xl font-extrabold text-zostel-orange animate-zostel-fade-up"
                  style={{ opacity: 0, animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>

          {/* Hover effects */}
          <div className="mt-10 mb-6">
            <h3 className="text-xl font-bold text-zostel-grey mb-4">Hover Effects</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-5 zostel-hover-lift cursor-pointer">
                <ZostelSymbol size={32} color="#f15824" />
                <h4 className="font-bold text-zostel-grey mt-3 text-sm">Hover Lift</h4>
                <code className="text-[10px] bg-zostel-beige px-2 py-0.5 rounded mt-1 inline-block">zostel-hover-lift</code>
              </div>
              <div className="bg-zostel-orange rounded-xl p-5 zostel-hover-glow cursor-pointer text-white">
                <ZostelSymbol size={32} color="#FFFFFF" />
                <h4 className="font-bold mt-3 text-sm">Hover Glow</h4>
                <code className="text-[10px] bg-white/20 px-2 py-0.5 rounded mt-1 inline-block">zostel-hover-glow</code>
              </div>
              <div className="bg-zostel-grey rounded-xl p-5 cursor-pointer text-white transition-transform hover:scale-105">
                <ZostelSymbol size={32} color="#FFFFFF" />
                <h4 className="font-bold mt-3 text-sm">Scale</h4>
                <code className="text-[10px] bg-white/20 px-2 py-0.5 rounded mt-1 inline-block">hover:scale-105</code>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== FRAMER MOTION TAB ====== */}
      {activeTab === 'framer' && (
        <div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-zostel-grey">Framer Motion Components</h2>
            <p className="text-zostel-grey/60 mt-1">React components powered by Framer Motion for scroll-triggered reveals, gestures, and physics-based animations.</p>
          </div>

          {/* Scroll Reveal demo */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">ScrollReveal</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Content animates in when scrolling into viewport. Four variants: fadeUp, scaleBounce, slideLeft, slideRight.</p>
              <div className="grid md:grid-cols-2 gap-4">
                <ScrollReveal variant="fadeUp">
                  <div className="bg-zostel-beige/50 rounded-xl p-6 text-center">
                    <ZostelSymbol size={40} color="#f15824" />
                    <p className="text-sm font-bold mt-3">fadeUp</p>
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="scaleBounce" delay={0.15}>
                  <div className="bg-zostel-beige/50 rounded-xl p-6 text-center">
                    <ZostelSymbol size={40} color="#f15824" />
                    <p className="text-sm font-bold mt-3">scaleBounce</p>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* Stagger List demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">StaggerList</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Children animate in with staggered delays.</p>
              <StaggerList className="grid grid-cols-4 gap-4">
                {['EXPLORE', 'DREAM', 'WANDER', 'LIVE'].map((word) => (
                  <StaggerItem key={word}>
                    <div className="bg-zostel-orange text-white rounded-xl p-4 text-center font-bold">
                      {word}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerList>
            </div>

            {/* Interactive Card demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">InteractiveCard</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Cards with hover lift, tap scale, and spring physics. Try hovering and clicking.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {['Adventure', 'Culture', 'Nature'].map((label) => (
                  <InteractiveCard key={label} className="bg-zostel-beige/50 rounded-xl p-6 text-center">
                    <ZostelSymbol size={32} color="#f15824" />
                    <p className="font-bold text-sm mt-3">{label}</p>
                  </InteractiveCard>
                ))}
              </div>
            </div>

            {/* Floating demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">Floating</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Gentle physics-based floating/bobbing motion.</p>
              <div className="flex justify-center gap-10">
                <Floating amplitude={6} duration={2.5}>
                  <div className="bg-zostel-orange rounded-full w-16 h-16 flex items-center justify-center">
                    <ZostelSymbol size={28} color="#FFFFFF" />
                  </div>
                </Floating>
                <Floating amplitude={10} duration={3.5}>
                  <div className="bg-field-2 rounded-full w-12 h-12 flex items-center justify-center">
                    <ZostelSymbol size={20} color="#FFFFFF" />
                  </div>
                </Floating>
                <Floating amplitude={4} duration={4}>
                  <div className="bg-water-3 rounded-full w-20 h-20 flex items-center justify-center">
                    <ZostelSymbol size={36} color="#FFFFFF" />
                  </div>
                </Floating>
              </div>
            </div>

            {/* TapBounce demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">TapBounce</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Click/tap any element for bouncy spring feedback.</p>
              <div className="flex justify-center gap-6">
                {['#f15824', '#00AA77', '#0066CC', '#9955CC'].map((color) => (
                  <TapBounce key={color}>
                    <div className="rounded-xl p-4" style={{ backgroundColor: color }}>
                      <ZostelSymbol size={32} color="#FFFFFF" />
                    </div>
                  </TapBounce>
                ))}
              </div>
            </div>

            {/* CountUp demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">CountUp</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Animated number counter that counts up when visible.</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-zostel-orange">
                    <CountUp to={208} suffix="+" />
                  </div>
                  <p className="text-sm text-zostel-grey/50">Icons</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-field-2">
                    <CountUp to={65} suffix="+" />
                  </div>
                  <p className="text-sm text-zostel-grey/50">Illustrations</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-water-3">
                    <CountUp to={23} suffix="+" />
                  </div>
                  <p className="text-sm text-zostel-grey/50">Animations</p>
                </div>
              </div>
            </div>

            {/* TextReveal demo */}
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold text-zostel-grey mb-2">TextReveal</h3>
              <p className="text-sm text-zostel-grey/60 mb-6">Character-by-character text reveal animation.</p>
              <div className="text-3xl font-bold text-zostel-orange">
                <TextReveal text="LIVE IT. NOW." letterDelay={0.06} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== PRESETS TAB ====== */}
      {activeTab === 'presets' && (
        <div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-zostel-grey">Animation Presets & Springs</h2>
            <p className="text-zostel-grey/60 mt-1">Reusable spring physics configurations, easing curves, and motion tokens for consistent brand motion.</p>
          </div>

          {/* Spring Physics */}
          <div className="bg-white rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-6">Spring Physics</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(Object.entries(springs) as [string, any][]).map(([name, config]) => (
                <motion.div
                  key={name}
                  className="bg-zostel-beige/50 rounded-xl p-5 cursor-pointer text-center"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={config}
                >
                  <div className="mb-3">
                    <ZostelSymbol size={28} color="#f15824" />
                  </div>
                  <h4 className="font-bold text-sm text-zostel-grey capitalize">{name}</h4>
                  <div className="text-[10px] text-zostel-grey/50 mt-1 space-y-0.5">
                    <p>stiffness: {config.stiffness}</p>
                    <p>damping: {config.damping}</p>
                    <p>mass: {config.mass}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-xs text-zostel-grey/40 mt-4">Hover and click each card to feel the spring physics difference.</p>
          </div>

          {/* Easing Curves */}
          <div className="bg-white rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-6">Easing Curves</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: 'Standard', curve: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'Most transitions' },
                { name: 'Enter', curve: 'cubic-bezier(0, 0, 0.2, 1)', use: 'Elements appearing' },
                { name: 'Exit', curve: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Elements disappearing' },
                { name: 'Bounce', curve: 'cubic-bezier(0.34, 1.56, 0.64, 1)', use: 'Playful entrances' },
                { name: 'Elastic', curve: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)', use: 'Snap-back effects' },
                { name: 'Sharp', curve: 'cubic-bezier(0.4, 0, 0.6, 1)', use: 'Emphasis/attention' },
              ].map((easing) => (
                <div key={easing.name} className="bg-zostel-beige/30 rounded-xl p-4">
                  <h4 className="font-bold text-sm text-zostel-grey">{easing.name}</h4>
                  <code className="text-[10px] text-zostel-orange block mt-1">{easing.curve}</code>
                  <p className="text-[10px] text-zostel-grey/50 mt-1">Use: {easing.use}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Duration tokens */}
          <div className="bg-white rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-zostel-grey mb-6">Duration Scale</h3>
            <div className="space-y-3">
              {[
                { name: 'instant', ms: 100, use: 'Color changes, opacity' },
                { name: 'fast', ms: 150, use: 'Micro-interactions, toggles' },
                { name: 'normal', ms: 300, use: 'Standard transitions' },
                { name: 'slow', ms: 500, use: 'Reveals, emphasis' },
                { name: 'slower', ms: 700, use: 'Complex entrances' },
                { name: 'page', ms: 600, use: 'Page transitions' },
                { name: 'ambient', ms: 3000, use: 'Background loops' },
              ].map((d) => (
                <div key={d.name} className="flex items-center gap-4">
                  <span className="text-sm font-bold text-zostel-grey w-20">{d.name}</span>
                  <div className="flex-1 bg-zostel-beige/50 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-zostel-orange rounded-full transition-all"
                      style={{ width: `${Math.min((d.ms / 3000) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-zostel-orange font-bold w-16 text-right">{d.ms}ms</span>
                  <span className="text-xs text-zostel-grey/50 w-40">{d.use}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Usage code */}
          <div className="bg-zostel-grey text-white rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-4">Usage</h3>
            <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto text-sm">
              <code>{`// Animation presets
import { springs, easings, durations, fadeUpVariants } from './lib/animation-presets';

// Motion components
import { ScrollReveal, StaggerList, StaggerItem, Floating, InteractiveCard, CountUp, TextReveal } from './components/motion/MotionWrappers';

// Lottie animations
import { createBirdFlightAnimation } from './lib/lottie-builder';
import { LottiePlayer } from './components/lottie/LottiePlayer';

// Lottie export
import LottieExporter from './components/lottie/LottieExporter';

// Example: Scroll-triggered card
<ScrollReveal variant="fadeUp">
  <InteractiveCard>
    <h3>Adventure awaits</h3>
  </InteractiveCard>
</ScrollReveal>

// Example: Spring physics
<motion.div
  whileHover={{ scale: 1.05 }}
  transition={springs.bouncy}
/>

// Example: CSS animation
<div className="animate-zostel-bounce-in">
  Welcome!
</div>`}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimationsShowcase;
