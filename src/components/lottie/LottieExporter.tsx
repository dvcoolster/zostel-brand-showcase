/**
 * LOTTIE EXPORTER
 *
 * Inspired by LottieFiles workflow - allows previewing, customizing,
 * and exporting Lottie animations as JSON files with metadata.
 */

import React, { useMemo, useState, useCallback } from 'react';
import { ControlledLottiePlayer } from './LottiePlayer';
import {
  animations,
  type AnimationName,
} from '../../lib/lottie-builder';

interface LottieExporterProps {
  className?: string;
}

interface AnimationMeta {
  name: string;
  displayName: string;
  description: string;
  category: 'logo' | 'nature' | 'ui' | 'pattern' | 'mascot' | 'weather' | 'travel';
  loop: boolean;
  duration: string;
  tags: string[];
}

const animationCatalog: Record<AnimationName, AnimationMeta> = {
  logoAssembly: {
    name: 'logoAssembly',
    displayName: 'Logo Assembly',
    description: 'Star scales up with bounce and rotation',
    category: 'logo',
    loop: false,
    duration: '1.5s',
    tags: ['logo', 'entrance', 'brand', 'bounce'],
  },
  logoPulse: {
    name: 'logoPulse',
    displayName: 'Logo Pulse',
    description: 'Gentle breathing effect for ambient presence',
    category: 'logo',
    loop: true,
    duration: '2s',
    tags: ['logo', 'ambient', 'pulse', 'loop'],
  },
  logoRotate: {
    name: 'logoRotate',
    displayName: 'Logo Rotate',
    description: 'Continuous rotation for loading states',
    category: 'logo',
    loop: true,
    duration: '8s',
    tags: ['logo', 'loading', 'rotate', 'loop'],
  },
  logoDraw: {
    name: 'logoDraw',
    displayName: 'Logo Draw',
    description: 'Stroke-based drawing reveal with fill fade-in',
    category: 'logo',
    loop: false,
    duration: '2s',
    tags: ['logo', 'draw', 'stroke', 'reveal'],
  },
  iconBounce: {
    name: 'iconBounce',
    displayName: 'Icon Bounce',
    description: 'Bouncy entrance for icons and elements',
    category: 'ui',
    loop: false,
    duration: '0.6s',
    tags: ['icon', 'entrance', 'bounce', 'micro'],
  },
  staggeredReveal: {
    name: 'staggeredReveal',
    displayName: 'Staggered Reveal',
    description: 'Words appearing sequentially with offset',
    category: 'ui',
    loop: false,
    duration: '1.5s',
    tags: ['text', 'stagger', 'reveal', 'entrance'],
  },
  wave: {
    name: 'wave',
    displayName: 'Wave',
    description: 'Flowing wave pattern for water themes',
    category: 'nature',
    loop: true,
    duration: '2s',
    tags: ['wave', 'water', 'nature', 'loop'],
  },
  compassSpin: {
    name: 'compassSpin',
    displayName: 'Compass Spin',
    description: 'Compass needle finding north with overshoot',
    category: 'travel',
    loop: false,
    duration: '1.2s',
    tags: ['compass', 'navigation', 'travel', 'spin'],
  },
  campfire: {
    name: 'campfire',
    displayName: 'Campfire',
    description: 'Flickering flames for outdoor theme',
    category: 'nature',
    loop: true,
    duration: '1s',
    tags: ['campfire', 'fire', 'outdoor', 'loop'],
  },
  treeSway: {
    name: 'treeSway',
    displayName: 'Tree Sway',
    description: 'Gentle wind-blown tree motion',
    category: 'nature',
    loop: true,
    duration: '3s',
    tags: ['tree', 'nature', 'wind', 'loop'],
  },
  sunRays: {
    name: 'sunRays',
    displayName: 'Sun Rays',
    description: 'Rotating sun with pulsing rays',
    category: 'nature',
    loop: true,
    duration: '4s',
    tags: ['sun', 'rays', 'nature', 'loop'],
  },
  birdFlight: {
    name: 'birdFlight',
    displayName: 'Bird Flight',
    description: 'Flock of birds taking off and flying',
    category: 'nature',
    loop: false,
    duration: '2s',
    tags: ['bird', 'flight', 'nature', 'wildlife'],
  },
  mountainParallax: {
    name: 'mountainParallax',
    displayName: 'Mountain Parallax',
    description: 'Layered mountain ranges with depth reveal',
    category: 'nature',
    loop: false,
    duration: '1.5s',
    tags: ['mountain', 'parallax', 'landscape', 'reveal'],
  },
  gondFlow: {
    name: 'gondFlow',
    displayName: 'Gond Flow',
    description: 'Traditional Gond art-inspired pattern motion',
    category: 'pattern',
    loop: true,
    duration: '3s',
    tags: ['gond', 'pattern', 'tribal', 'indian', 'loop'],
  },
  khovarPulse: {
    name: 'khovarPulse',
    displayName: 'Khovar Pulse',
    description: 'Expanding concentric circles in Khovar style',
    category: 'pattern',
    loop: true,
    duration: '2s',
    tags: ['khovar', 'pattern', 'circles', 'tribal', 'loop'],
  },
  rain: {
    name: 'rain',
    displayName: 'Rain',
    description: 'Gentle rain drops falling diagonally',
    category: 'weather',
    loop: true,
    duration: '1.5s',
    tags: ['rain', 'weather', 'nature', 'loop'],
  },
  snow: {
    name: 'snow',
    displayName: 'Snow',
    description: 'Snowflakes drifting down with rotation',
    category: 'weather',
    loop: true,
    duration: '3s',
    tags: ['snow', 'weather', 'winter', 'loop'],
  },
  loadingSpinner: {
    name: 'loadingSpinner',
    displayName: 'Loading Spinner',
    description: 'Brand-styled rotating dot loader',
    category: 'ui',
    loop: true,
    duration: '1.2s',
    tags: ['loading', 'spinner', 'ui', 'loop'],
  },
  confettiBurst: {
    name: 'confettiBurst',
    displayName: 'Confetti Burst',
    description: 'Celebration burst with brand-colored particles',
    category: 'ui',
    loop: false,
    duration: '2s',
    tags: ['confetti', 'celebration', 'success', 'burst'],
  },
  pathDraw: {
    name: 'pathDraw',
    displayName: 'Path Draw',
    description: 'Animated travel path drawing with waypoints',
    category: 'travel',
    loop: false,
    duration: '2.5s',
    tags: ['path', 'map', 'travel', 'draw', 'route'],
  },
  backpackBounce: {
    name: 'backpackBounce',
    displayName: 'Backpack Bounce',
    description: 'Backpack with spring physics entrance',
    category: 'travel',
    loop: false,
    duration: '1s',
    tags: ['backpack', 'bounce', 'travel', 'entrance'],
  },
  starTwinkle: {
    name: 'starTwinkle',
    displayName: 'Star Twinkle',
    description: 'Night sky with twinkling star field',
    category: 'nature',
    loop: true,
    duration: '4s',
    tags: ['star', 'night', 'twinkle', 'sky', 'loop'],
  },
  zManFlying: {
    name: 'zManFlying',
    displayName: 'Z-Man Flying',
    description: 'Brand mascot superhero flying across',
    category: 'mascot',
    loop: false,
    duration: '2s',
    tags: ['mascot', 'zman', 'flying', 'superhero'],
  },
};

const categoryColors: Record<string, string> = {
  logo: 'bg-zostel-orange text-white',
  nature: 'bg-field-2 text-white',
  ui: 'bg-water-3 text-white',
  pattern: 'bg-valley-1 text-white',
  mascot: 'bg-sunny-1 text-zostel-grey',
  weather: 'bg-water-1 text-zostel-grey',
  travel: 'bg-flower-1 text-white',
};

const categoryLabels: Record<string, string> = {
  logo: 'Logo',
  nature: 'Nature',
  ui: 'UI',
  pattern: 'Pattern',
  mascot: 'Mascot',
  weather: 'Weather',
  travel: 'Travel',
};

/**
 * LottieExporter: Browse, preview, and download Lottie animations.
 * Inspired by LottieFiles discover-and-export workflow.
 */
const LottieExporter: React.FC<LottieExporterProps> = ({ className = '' }) => {
  const [selectedAnimation, setSelectedAnimation] = useState<AnimationName>('logoAssembly');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bgColor, setBgColor] = useState('#F0EDDE');

  const allNames = Object.keys(animationCatalog) as AnimationName[];
  const categories = ['all', ...new Set(allNames.map((n) => animationCatalog[n].category))];

  const filteredAnimations = useMemo(() => {
    return allNames.filter((name) => {
      const meta = animationCatalog[name];
      const matchesCategory = filterCategory === 'all' || meta.category === filterCategory;
      const matchesSearch =
        !searchQuery ||
        meta.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.tags.some((t) => t.includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  const selectedMeta = animationCatalog[selectedAnimation];
  const selectedData = useMemo(
    () => animations[selectedAnimation](),
    [selectedAnimation]
  );

  const handleExportJSON = useCallback(() => {
    const data = animations[selectedAnimation]();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zostel-${selectedMeta.name}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [selectedAnimation, selectedMeta.name]);

  const handleCopyJSON = useCallback(async () => {
    const data = animations[selectedAnimation]();
    const json = JSON.stringify(data, null, 2);
    try {
      await navigator.clipboard.writeText(json);
    } catch {
      // Fallback: create a temporary textarea
      const textArea = document.createElement('textarea');
      textArea.value = json;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  }, [selectedAnimation]);

  return (
    <div className={className}>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Browse panel */}
        <div className="lg:col-span-1">
          {/* Search */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search animations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-zostel-grey/20 bg-white text-zostel-grey placeholder:text-zostel-grey/40 focus:outline-none focus:ring-2 focus:ring-zostel-orange/50"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  filterCategory === cat
                    ? 'bg-zostel-orange text-white'
                    : 'bg-zostel-beige text-zostel-grey hover:bg-zostel-orange/20'
                }`}
              >
                {cat === 'all' ? 'All' : categoryLabels[cat] || cat}
              </button>
            ))}
          </div>

          {/* Animation list */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
            {filteredAnimations.map((name) => {
              const meta = animationCatalog[name];
              return (
                <button
                  key={name}
                  onClick={() => setSelectedAnimation(name)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                    selectedAnimation === name
                      ? 'bg-zostel-orange text-white shadow-md'
                      : 'bg-white hover:bg-zostel-beige/70 text-zostel-grey'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        selectedAnimation === name
                          ? 'bg-white/20 text-white'
                          : categoryColors[meta.category]
                      }`}
                    >
                      {categoryLabels[meta.category]}
                    </span>
                    <span className="font-bold text-sm">{meta.displayName}</span>
                  </div>
                  <p className={`text-xs mt-1 ${selectedAnimation === name ? 'text-white/70' : 'text-zostel-grey/50'}`}>
                    {meta.description}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-zostel-grey/40 mt-3 text-center">
            {filteredAnimations.length} of {allNames.length} animations
          </p>
        </div>

        {/* Right: Preview & Export panel */}
        <div className="lg:col-span-2">
          {/* Preview */}
          <div
            className="rounded-2xl p-8 mb-6 flex items-center justify-center min-h-[300px]"
            style={{ backgroundColor: bgColor }}
          >
            <ControlledLottiePlayer
              animationData={selectedData}
              loop={selectedMeta.loop}
              autoplay={true}
              style={{ width: 200, height: 200 }}
              showControls
            />
          </div>

          {/* Background color picker */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm text-zostel-grey/60">Background:</span>
            {['#F0EDDE', '#FFFFFF', '#2b2b2a', '#f15824', '#0066CC', '#00AA77'].map((color) => (
              <button
                key={color}
                onClick={() => setBgColor(color)}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${
                  bgColor === color ? 'border-zostel-orange scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* Metadata */}
          <div className="bg-white rounded-xl p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-zostel-grey">{selectedMeta.displayName}</h3>
                <p className="text-zostel-grey/60 mt-1">{selectedMeta.description}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColors[selectedMeta.category]}`}>
                {categoryLabels[selectedMeta.category]}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-zostel-beige/50 rounded-lg p-3 text-center">
                <p className="text-xs text-zostel-grey/50">Duration</p>
                <p className="text-lg font-bold text-zostel-orange">{selectedMeta.duration}</p>
              </div>
              <div className="bg-zostel-beige/50 rounded-lg p-3 text-center">
                <p className="text-xs text-zostel-grey/50">Type</p>
                <p className="text-lg font-bold text-zostel-grey">{selectedMeta.loop ? 'Loop' : 'One-shot'}</p>
              </div>
              <div className="bg-zostel-beige/50 rounded-lg p-3 text-center">
                <p className="text-xs text-zostel-grey/50">Format</p>
                <p className="text-lg font-bold text-zostel-grey">Lottie JSON</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {selectedMeta.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-zostel-beige rounded text-xs text-zostel-grey/70"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Export actions */}
          <div className="flex gap-4">
            <button
              onClick={handleExportJSON}
              className="flex-1 py-3 px-6 bg-zostel-orange text-white font-bold rounded-xl hover:bg-zostel-orange/90 transition-colors flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download JSON
            </button>
            <button
              onClick={handleCopyJSON}
              className="flex-1 py-3 px-6 bg-zostel-grey text-white font-bold rounded-xl hover:bg-zostel-grey/80 transition-colors flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy JSON
            </button>
          </div>

          {/* Usage snippet */}
          <div className="bg-zostel-grey text-white rounded-xl p-5 mt-6">
            <h4 className="text-sm font-bold mb-2 text-zostel-orange">Quick Usage</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`import { ${selectedAnimation === 'logoAssembly' ? 'createLogoAssemblyAnimation' : `create${selectedMeta.displayName.replace(/\s/g, '')}Animation`} } from '../lib/lottie-builder';
import { LottiePlayer } from '../components/lottie/LottiePlayer';

const data = ${selectedAnimation === 'logoAssembly' ? 'createLogoAssemblyAnimation' : `create${selectedMeta.displayName.replace(/\s/g, '')}Animation`}();

<LottiePlayer
  animationData={data}
  loop={${selectedMeta.loop}}
  autoplay={true}
/>`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LottieExporter;
