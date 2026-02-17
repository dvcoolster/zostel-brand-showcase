/**
 * ZOSTEL LOTTIE ANIMATION BUILDER
 *
 * Programmatic Lottie JSON generation for brand animations.
 * These functions create Lottie-compatible JSON structures that can be
 * played using lottie-web or @lottiefiles/react-lottie-player.
 */

// Lottie animation structure types
interface LottieAnimation {
  v: string; // version
  fr: number; // frame rate
  ip: number; // in point
  op: number; // out point
  w: number; // width
  h: number; // height
  nm: string; // name
  ddd: number; // 3d
  assets: any[];
  layers: LottieLayer[];
}

interface LottieLayer {
  ddd: number;
  ind: number;
  ty: number; // layer type (4 = shape)
  nm: string;
  sr: number;
  ks: LottieTransform;
  ao: number;
  shapes?: any[];
  ip: number;
  op: number;
  st: number;
  bm: number;
}

interface LottieTransform {
  o?: { a: number; k: number }; // opacity
  r?: { a: number; k: number | any[] }; // rotation
  p?: { a: number; k: number[] | any[] }; // position
  a?: { a: number; k: number[] }; // anchor
  s?: { a: number; k: number[] | any[] }; // scale
}

// Helper to create keyframe animation with dimension-aware easing
function createKeyframes(
  startValue: number[],
  endValue: number[],
  startFrame: number,
  endFrame: number,
  easing: 'linear' | 'easeOut' | 'easeInOut' = 'easeOut'
): any[] {
  // Lottie requires easing arrays to match the dimensionality of the animated property
  const dimensions = startValue.length;

  const easingValues = {
    linear: { ix: 1, iy: 1, ox: 0, oy: 0 },
    easeOut: { ix: 0.2, iy: 1, ox: 0.8, oy: 0 },
    easeInOut: { ix: 0.4, iy: 1, ox: 0.6, oy: 0 },
  };

  const { ix, iy, ox, oy } = easingValues[easing];

  return [
    {
      t: startFrame,
      s: startValue,
      i: { x: Array(dimensions).fill(ix), y: Array(dimensions).fill(iy) },
      o: { x: Array(dimensions).fill(ox), y: Array(dimensions).fill(oy) },
    },
    {
      t: endFrame,
      s: endValue,
    },
  ];
}

// Create base animation structure
function createBaseAnimation(
  name: string,
  duration: number,
  frameRate: number = 60
): LottieAnimation {
  const totalFrames = Math.round(duration * frameRate);

  return {
    v: '5.7.8',
    fr: frameRate,
    ip: 0,
    op: totalFrames,
    w: 100,
    h: 100,
    nm: name,
    ddd: 0,
    assets: [],
    layers: [],
  };
}

// Create a shape layer
function createShapeLayer(
  index: number,
  name: string,
  shapes: any[],
  transform: LottieTransform,
  inPoint: number,
  outPoint: number
): LottieLayer {
  return {
    ddd: 0,
    ind: index,
    ty: 4,
    nm: name,
    sr: 1,
    ks: transform,
    ao: 0,
    shapes,
    ip: inPoint,
    op: outPoint,
    st: 0,
    bm: 0,
  };
}

/**
 * Create the Zostel logo symbol shape for Lottie
 * This is a simplified 6-pointed star that represents the brand essence
 * The actual logo is too complex for Lottie, so we use this stylized version
 */
function createZostelLogoShape(color: string = '#f15824'): any {
  // Create a 6-pointed star shape that evokes the Zostel symbol
  // The star has alternating long and short points
  const points: number[][] = [];
  const innerRadius = 12;
  const outerRadius = 28;

  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    points.push([
      50 + Math.cos(angle) * radius,
      50 + Math.sin(angle) * radius
    ]);
  }

  return {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: points,
            i: points.map(() => [0, 0]),
            o: points.map(() => [0, 0]),
          },
        },
        nm: 'Zostel Star',
      },
      {
        ty: 'fl',
        c: {
          a: 0,
          k: hexToRgb(color),
        },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Zostel Symbol',
  };
}

// Create a chevron/arrow shape (for decorative animations)
function createChevronShape(
  color: string = '#f15824',
  rotation: number = 0
): any {
  return {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: [
              [0, -15],
              [10, 5],
              [0, -5],
              [-10, 5],
            ],
            i: [
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
            ],
            o: [
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
            ],
          },
        },
        nm: 'Path',
      },
      {
        ty: 'fl',
        c: {
          a: 0,
          k: hexToRgb(color),
        },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [50, 50] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: rotation },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Chevron',
  };
}

// Convert hex color to RGB array [r, g, b, 1]
function hexToRgb(hex: string): number[] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [1, 0.33, 0.25, 1]; // Default orange

  return [
    parseInt(result[1], 16) / 255,
    parseInt(result[2], 16) / 255,
    parseInt(result[3], 16) / 255,
    1,
  ];
}

/**
 * Logo Assembly Animation
 * Logo scales up from center with a bounce effect and slight rotation
 */
export function createLogoAssemblyAnimation(): LottieAnimation {
  const anim = createBaseAnimation('logo-assembly', 1.5);
  const totalFrames = anim.op;

  const layer = createShapeLayer(
    0,
    'zostel-logo',
    [createZostelLogoShape('#f15824')],
    {
      o: {
        a: 1,
        k: [
          { t: 0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
          { t: 20, s: [100] },
        ],
      } as any,
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: {
        a: 1,
        k: [
          { t: 0, s: [0, 0], i: { x: [0.2, 0.2], y: [1.5, 1.5] }, o: { x: [0.8, 0.8], y: [0, 0] } },
          { t: 40, s: [120, 120], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 55, s: [95, 95], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 70, s: [105, 105], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: totalFrames, s: [100, 100] },
        ],
      } as any,
      r: {
        a: 1,
        k: [
          { t: 0, s: [-30], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
          { t: 50, s: [10], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames, s: [0] },
        ],
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Logo Pulse Animation
 * Gentle breathing effect on the logo
 */
export function createLogoPulseAnimation(): LottieAnimation {
  const anim = createBaseAnimation('logo-pulse', 2);
  const totalFrames = anim.op;

  const layer = createShapeLayer(
    0,
    'zostel-logo',
    [createZostelLogoShape('#f15824')],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: {
        a: 1,
        k: [
          { t: 0, s: [100, 100], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 60, s: [112, 112], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 120, s: [100, 100] },
        ],
      } as any,
      o: {
        a: 1,
        k: [
          { t: 0, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 60, s: [80], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 120, s: [100] },
        ],
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Logo Rotate Animation
 * Slow continuous rotation
 */
export function createLogoRotateAnimation(): LottieAnimation {
  const anim = createBaseAnimation('logo-rotate', 8);
  const totalFrames = anim.op;

  const layer: LottieLayer = {
    ddd: 0,
    ind: 0,
    ty: 4,
    nm: 'zostel-logo',
    sr: 1,
    ks: {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
      r: {
        a: 1,
        k: [
          { t: 0, s: [0], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
          { t: totalFrames, s: [360] },
        ],
      },
      o: { a: 0, k: 100 },
    },
    ao: 0,
    shapes: [createZostelLogoShape('#f15824')],
    ip: 0,
    op: totalFrames,
    st: 0,
    bm: 0,
  };

  anim.layers.push(layer);

  return anim;
}

/**
 * Icon Bounce Animation
 * Bouncy entrance effect for icons
 */
export function createIconBounceAnimation(color: string = '#f15824'): LottieAnimation {
  const anim = createBaseAnimation('icon-bounce', 0.6);
  const totalFrames = anim.op;

  // Create a simple circle as placeholder icon shape
  const iconShape = {
    ty: 'gr',
    it: [
      {
        ty: 'el',
        p: { a: 0, k: [50, 50] },
        s: { a: 0, k: [40, 40] },
        nm: 'Circle',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb(color) },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Icon',
  };

  const layer = createShapeLayer(
    0,
    'icon',
    [iconShape],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: {
        a: 1,
        k: [
          { t: 0, s: [0, 0], i: { x: [0.2, 0.2], y: [1.5, 1.5] }, o: { x: [0.8, 0.8], y: [0, 0] } },
          { t: 18, s: [120, 120], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 28, s: [90, 90], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 36, s: [100, 100] },
        ],
      } as any,
      o: {
        a: 1,
        k: createKeyframes([0], [100], 0, 10),
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Staggered Text Reveal Animation
 * Words appearing one after another with offset
 */
export function createStaggeredRevealAnimation(
  wordCount: number = 4,
  color: string = '#f15824'
): LottieAnimation {
  const anim = createBaseAnimation('staggered-reveal', 1.5);
  const totalFrames = anim.op;
  const staggerDelay = 10; // frames between each word

  for (let i = 0; i < wordCount; i++) {
    const startFrame = i * staggerDelay;
    const yOffset = i * 20;

    // Create rectangle as word placeholder
    const wordShape = {
      ty: 'gr',
      it: [
        {
          ty: 'rc',
          p: { a: 0, k: [50, 25 + yOffset] },
          s: { a: 0, k: [60, 12] },
          r: { a: 0, k: 2 },
          nm: 'Rect',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb(color) },
          o: { a: 0, k: 100 - i * 20 }, // Decreasing opacity
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Word ${i + 1}`,
    };

    const layer = createShapeLayer(
      i,
      `word-${i}`,
      [wordShape],
      {
        p: {
          a: 1,
          k: [
            { t: startFrame, s: [-30, 50], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
            { t: startFrame + 20, s: [50, 50] },
          ],
        } as any,
        a: { a: 0, k: [50, 50, 0] },
        s: { a: 0, k: [100, 100, 100] },
        o: {
          a: 1,
          k: createKeyframes([0], [100], startFrame, startFrame + 15),
        } as any,
      },
      0,
      totalFrames
    );

    anim.layers.push(layer);
  }

  return anim;
}

/**
 * Wave Animation
 * Flowing wave pattern for water/nature themes
 */
export function createWaveAnimation(): LottieAnimation {
  const anim = createBaseAnimation('wave', 2);
  const totalFrames = anim.op;

  // Create wave path
  const waveShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: false,
            v: [
              [0, 50],
              [25, 40],
              [50, 50],
              [75, 60],
              [100, 50],
            ],
            i: [
              [0, 0],
              [10, 0],
              [10, 0],
              [10, 0],
              [0, 0],
            ],
            o: [
              [10, 0],
              [10, 0],
              [10, 0],
              [10, 0],
              [0, 0],
            ],
          },
        },
        nm: 'Wave Path',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#00AACC') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 3 },
        lc: 2,
        lj: 2,
        nm: 'Stroke',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Wave',
  };

  const layer = createShapeLayer(
    0,
    'wave',
    [waveShape],
    {
      p: {
        a: 1,
        k: [
          { t: 0, s: [0, 50], i: { x: [1, 1], y: [1, 1] }, o: { x: [0, 0], y: [0, 0] } },
          { t: totalFrames / 2, s: [10, 50], i: { x: [1, 1], y: [1, 1] }, o: { x: [0, 0], y: [0, 0] } },
          { t: totalFrames, s: [0, 50] },
        ],
      } as any,
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Compass Spin Animation
 * Compass needle finding north
 */
export function createCompassSpinAnimation(): LottieAnimation {
  const anim = createBaseAnimation('compass-spin', 1.2);
  const totalFrames = anim.op;

  // Compass needle shape
  const needleShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: [
              [50, 20],
              [55, 50],
              [50, 45],
              [45, 50],
            ],
            i: [[0, 0], [0, 0], [0, 0], [0, 0]],
            o: [[0, 0], [0, 0], [0, 0], [0, 0]],
          },
        },
        nm: 'Needle',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [50, 50] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Compass Needle',
  };

  const layer = createShapeLayer(
    0,
    'needle',
    [needleShape],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      r: {
        a: 1,
        k: [
          { t: 0, s: [270], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
          { t: 30, s: [380], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 50, s: [350], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 65, s: [365], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames, s: [360] },
        ],
      } as any,
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Logo Draw Animation
 * Stroke-based drawing effect for the logo outline
 */
export function createLogoDrawAnimation(): LottieAnimation {
  const anim = createBaseAnimation('logo-draw', 2);
  const totalFrames = anim.op;

  // Create the star outline with stroke
  const points: number[][] = [];
  const radius = 28;

  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const r = i % 2 === 0 ? radius : 12;
    points.push([
      50 + Math.cos(angle) * r,
      50 + Math.sin(angle) * r
    ]);
  }

  const drawShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: points,
            i: points.map(() => [0, 0]),
            o: points.map(() => [0, 0]),
          },
        },
        nm: 'Logo Path',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 2 },
        lc: 2,
        lj: 2,
        nm: 'Stroke',
      },
      {
        ty: 'tm', // Trim paths for draw effect
        s: { a: 0, k: 0 },
        e: {
          a: 1,
          k: [
            { t: 0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
            { t: totalFrames * 0.7, s: [100] },
          ],
        },
        o: { a: 0, k: 0 },
        nm: 'Trim',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Logo Draw',
  };

  // Also add a fill that fades in after the stroke
  const fillShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: points,
            i: points.map(() => [0, 0]),
            o: points.map(() => [0, 0]),
          },
        },
        nm: 'Logo Fill Path',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: {
          a: 1,
          k: [
            { t: totalFrames * 0.5, s: [0], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames, s: [100] },
          ],
        },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Logo Fill',
  };

  const layer = createShapeLayer(
    0,
    'logo-draw',
    [fillShape, drawShape],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Campfire Animation
 * Flickering campfire for outdoor/adventure theme
 */
export function createCampfireAnimation(): LottieAnimation {
  const anim = createBaseAnimation('campfire', 1);
  const totalFrames = anim.op;

  // Create flame shapes
  const createFlame = (offsetX: number, height: number, delay: number) => ({
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 1,
          k: [
            {
              t: delay,
              s: [{
                c: true,
                v: [[50 + offsetX, 70], [45 + offsetX, 50], [50 + offsetX, 70 - height], [55 + offsetX, 50]],
                i: [[0, 0], [3, 0], [0, -5], [-3, 0]],
                o: [[-3, 0], [0, -5], [3, 0], [0, 0]],
              }],
              i: { x: 0.4, y: 1 },
              o: { x: 0.6, y: 0 },
            },
            {
              t: delay + 15,
              s: [{
                c: true,
                v: [[50 + offsetX, 70], [43 + offsetX, 52], [50 + offsetX, 70 - height - 5], [57 + offsetX, 52]],
                i: [[0, 0], [4, 0], [0, -6], [-4, 0]],
                o: [[-4, 0], [0, -6], [4, 0], [0, 0]],
              }],
              i: { x: 0.4, y: 1 },
              o: { x: 0.6, y: 0 },
            },
            {
              t: delay + 30,
              s: [{
                c: true,
                v: [[50 + offsetX, 70], [45 + offsetX, 50], [50 + offsetX, 70 - height], [55 + offsetX, 50]],
                i: [[0, 0], [3, 0], [0, -5], [-3, 0]],
                o: [[-3, 0], [0, -5], [3, 0], [0, 0]],
              }],
            },
          ],
        },
        nm: 'Flame',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Flame Shape',
  });

  // Log shape
  const logShape = {
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50, 78] },
        s: { a: 0, k: [30, 8] },
        r: { a: 0, k: 4 },
        nm: 'Log',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#8B4513') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 15 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Log',
  };

  const layer = createShapeLayer(
    0,
    'campfire',
    [logShape, createFlame(-5, 25, 0), createFlame(5, 20, 10), createFlame(0, 30, 5)],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Tree Sway Animation
 * Gentle swaying tree for nature theme
 */
export function createTreeSwayAnimation(): LottieAnimation {
  const anim = createBaseAnimation('tree-sway', 3);
  const totalFrames = anim.op;

  // Tree trunk
  const trunkShape = {
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50, 75] },
        s: { a: 0, k: [8, 30] },
        r: { a: 0, k: 2 },
        nm: 'Trunk',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#8B4513') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Trunk',
  };

  // Tree foliage (triangular pine shape)
  const foliageShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: [[50, 20], [70, 60], [30, 60]],
            i: [[0, 0], [0, 0], [0, 0]],
            o: [[0, 0], [0, 0], [0, 0]],
          },
        },
        nm: 'Foliage',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#00AA77') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [50, 60] },
        s: { a: 0, k: [100, 100] },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames / 4, s: [3], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames / 2, s: [0], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames * 0.75, s: [-3], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames, s: [0] },
          ],
        },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Foliage',
  };

  const layer = createShapeLayer(
    0,
    'tree',
    [trunkShape, foliageShape],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Sun Rays Animation
 * Rotating sun with animated rays
 */
export function createSunRaysAnimation(): LottieAnimation {
  const anim = createBaseAnimation('sun-rays', 4);
  const totalFrames = anim.op;

  // Sun circle
  const sunShape = {
    ty: 'gr',
    it: [
      {
        ty: 'el',
        p: { a: 0, k: [50, 50] },
        s: { a: 0, k: [30, 30] },
        nm: 'Sun',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#FFAA00') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Sun Circle',
  };

  // Sun rays
  const createRay = (angle: number) => ({
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50 + Math.cos(angle * Math.PI / 180) * 25, 50 + Math.sin(angle * Math.PI / 180) * 25] },
        s: { a: 0, k: [3, 12] },
        r: { a: 0, k: 1 },
        nm: 'Ray',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#FFAA00') },
        o: {
          a: 1,
          k: [
            { t: 0, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames / 2, s: [50], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: totalFrames, s: [100] },
          ],
        },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [50, 50] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: angle },
        o: { a: 0, k: 100 },
      },
    ],
    nm: `Ray ${angle}`,
  });

  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map(createRay);

  const layer: LottieLayer = {
    ddd: 0,
    ind: 0,
    ty: 4,
    nm: 'sun',
    sr: 1,
    ks: {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
      r: {
        a: 1,
        k: [
          { t: 0, s: [0], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
          { t: totalFrames, s: [360] },
        ],
      },
      o: { a: 0, k: 100 },
    },
    ao: 0,
    shapes: [sunShape, ...rays],
    ip: 0,
    op: totalFrames,
    st: 0,
    bm: 0,
  };

  anim.layers.push(layer);
  return anim;
}

/**
 * Bird Flight Animation
 * Flock of birds taking off and flying across
 */
export function createBirdFlightAnimation(): LottieAnimation {
  const anim = createBaseAnimation('bird-flight', 2);
  const totalFrames = anim.op;

  const createBird = (startX: number, startY: number, delay: number, scale: number) => {
    const birdShape = {
      ty: 'gr',
      it: [
        {
          ty: 'sh',
          ks: {
            a: 1,
            k: [
              {
                t: delay,
                s: [{
                  c: false,
                  v: [[-8, 2], [0, -4], [8, 2]],
                  i: [[0, 0], [3, -3], [0, 0]],
                  o: [[0, 0], [-3, -3], [0, 0]],
                }],
                i: { x: 0.4, y: 1 },
                o: { x: 0.6, y: 0 },
              },
              {
                t: delay + 15,
                s: [{
                  c: false,
                  v: [[-8, -2], [0, 4], [8, -2]],
                  i: [[0, 0], [3, 3], [0, 0]],
                  o: [[0, 0], [-3, 3], [0, 0]],
                }],
                i: { x: 0.4, y: 1 },
                o: { x: 0.6, y: 0 },
              },
              {
                t: delay + 30,
                s: [{
                  c: false,
                  v: [[-8, 2], [0, -4], [8, 2]],
                  i: [[0, 0], [3, -3], [0, 0]],
                  o: [[0, 0], [-3, -3], [0, 0]],
                }],
              },
            ],
          },
          nm: 'Wing',
        },
        {
          ty: 'st',
          c: { a: 0, k: hexToRgb('#2b2b2a') },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          lc: 2,
          lj: 2,
          nm: 'Stroke',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [startX, startY] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [scale, scale] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: 'Bird',
    };

    return birdShape;
  };

  const layer = createShapeLayer(
    0,
    'birds',
    [
      createBird(20, 40, 0, 100),
      createBird(35, 35, 5, 80),
      createBird(30, 50, 10, 70),
      createBird(45, 30, 8, 60),
      createBird(15, 55, 3, 90),
    ],
    {
      p: {
        a: 1,
        k: [
          { t: 0, s: [0, 60], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
          { t: totalFrames, s: [110, 20] },
        ],
      } as any,
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
      o: {
        a: 1,
        k: [
          { t: 0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
          { t: 15, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames - 20, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames, s: [0] },
        ],
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Mountain Parallax Animation
 * Layered mountain ranges revealing with parallax depth
 */
export function createMountainParallaxAnimation(): LottieAnimation {
  const anim = createBaseAnimation('mountain-parallax', 1.5);
  const totalFrames = anim.op;

  const createMountainLayer = (
    index: number,
    color: string,
    peaks: number[][],
    yOffset: number,
    delay: number,
    opacity: number
  ) => {
    const allPoints = [[0, 100], ...peaks, [100, 100]];
    const mountainShape = {
      ty: 'gr',
      it: [
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              c: true,
              v: allPoints,
              i: allPoints.map(() => [0, 0]),
              o: allPoints.map(() => [0, 0]),
            },
          },
          nm: 'Mountain',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb(color) },
          o: { a: 0, k: opacity },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, yOffset] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Mountain Layer ${index}`,
    };

    return createShapeLayer(
      index,
      `mountain-${index}`,
      [mountainShape],
      {
        p: {
          a: 1,
          k: [
            { t: delay, s: [50, 100], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
            { t: delay + 30, s: [50, 50] },
          ],
        } as any,
        a: { a: 0, k: [50, 50, 0] },
        s: { a: 0, k: [100, 100, 100] },
        o: {
          a: 1,
          k: createKeyframes([0], [100], delay, delay + 20),
        } as any,
      },
      0,
      totalFrames
    );
  };

  // Back layer - lightest
  anim.layers.push(createMountainLayer(0, '#00AA77', [[20, 30], [40, 45], [60, 25], [80, 40]], -10, 0, 30));
  // Middle layer
  anim.layers.push(createMountainLayer(1, '#00AA77', [[15, 40], [35, 20], [55, 45], [75, 30], [90, 50]], -5, 10, 55));
  // Front layer - darkest
  anim.layers.push(createMountainLayer(2, '#2b2b2a', [[10, 55], [30, 35], [50, 60], [70, 40], [85, 55]], 0, 20, 80));

  return anim;
}

/**
 * Gond Flow Animation
 * Traditional Gond art-inspired repeating wave/scale pattern motion
 */
export function createGondFlowAnimation(): LottieAnimation {
  const anim = createBaseAnimation('gond-flow', 3);
  const totalFrames = anim.op;

  // Create a row of scale/fish-scale shapes that undulate
  const scales: any[] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const x = 10 + col * 16 + (row % 2 === 1 ? 8 : 0);
      const y = 25 + row * 14;
      const delay = (row * 6 + col) * 3;

      scales.push({
        ty: 'gr',
        it: [
          {
            ty: 'el',
            p: { a: 0, k: [x, y] },
            s: { a: 0, k: [14, 10] },
            nm: 'Scale',
          },
          {
            ty: 'st',
            c: { a: 0, k: hexToRgb('#f15824') },
            o: {
              a: 1,
              k: [
                { t: delay % totalFrames, s: [40], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
                { t: (delay + totalFrames / 3) % totalFrames, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
                { t: (delay + totalFrames * 2 / 3) % totalFrames, s: [40] },
              ],
            },
            w: { a: 0, k: 1.5 },
            lc: 2,
            lj: 2,
            nm: 'Stroke',
          },
          {
            ty: 'fl',
            c: { a: 0, k: hexToRgb('#f15824') },
            o: {
              a: 1,
              k: [
                { t: delay % totalFrames, s: [5], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
                { t: (delay + totalFrames / 3) % totalFrames, s: [25], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
                { t: (delay + totalFrames * 2 / 3) % totalFrames, s: [5] },
              ],
            },
            r: 1,
            nm: 'Fill',
          },
          {
            ty: 'tr',
            p: { a: 0, k: [0, 0] },
            a: { a: 0, k: [0, 0] },
            s: { a: 0, k: [100, 100] },
            r: { a: 0, k: 0 },
            o: { a: 0, k: 100 },
          },
        ],
        nm: `Scale_${row}_${col}`,
      });
    }
  }

  const layer = createShapeLayer(
    0,
    'gond-pattern',
    scales,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Khovar Pulse Animation
 * Expanding concentric circles inspired by Khovar tribal art
 */
export function createKhovarPulseAnimation(): LottieAnimation {
  const anim = createBaseAnimation('khovar-pulse', 2);
  const totalFrames = anim.op;

  for (let i = 0; i < 5; i++) {
    const delay = i * 12;
    const maxSize = 20 + i * 16;

    const circleShape = {
      ty: 'gr',
      it: [
        {
          ty: 'el',
          p: { a: 0, k: [50, 50] },
          s: { a: 0, k: [10, 10] },
          nm: 'Circle',
        },
        {
          ty: 'st',
          c: { a: 0, k: hexToRgb('#f15824') },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 2 },
          lc: 2,
          lj: 2,
          nm: 'Stroke',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Ring ${i}`,
    };

    const layer = createShapeLayer(
      i,
      `ring-${i}`,
      [circleShape],
      {
        p: { a: 0, k: [50, 50, 0] },
        a: { a: 0, k: [50, 50, 0] },
        s: {
          a: 1,
          k: [
            { t: delay, s: [0, 0], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
            { t: delay + 50, s: [maxSize * 2, maxSize * 2] },
          ],
        } as any,
        o: {
          a: 1,
          k: [
            { t: delay, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
            { t: delay + 50, s: [0] },
          ],
        } as any,
      },
      0,
      totalFrames
    );

    anim.layers.push(layer);
  }

  return anim;
}

/**
 * Rain Falling Animation
 * Gentle rain drops for weather/mood themes
 */
export function createRainAnimation(): LottieAnimation {
  const anim = createBaseAnimation('rain', 1.5);
  const totalFrames = anim.op;

  const drops: any[] = [];
  for (let i = 0; i < 20; i++) {
    const x = 5 + Math.random() * 90;
    const startY = -5 - Math.random() * 20;
    const length = 4 + Math.random() * 6;
    const delay = Math.floor(Math.random() * (totalFrames * 0.6));

    drops.push({
      ty: 'gr',
      it: [
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              c: false,
              v: [[x, startY], [x - 2, startY + length]],
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
            },
          },
          nm: 'Drop',
        },
        {
          ty: 'st',
          c: { a: 0, k: hexToRgb('#99DDFF') },
          o: { a: 0, k: 60 + Math.random() * 40 },
          w: { a: 0, k: 1 + Math.random() * 0.5 },
          lc: 2,
          lj: 2,
          nm: 'Stroke',
        },
        {
          ty: 'tr',
          p: {
            a: 1,
            k: [
              { t: delay, s: [0, 0], i: { x: [1, 1], y: [1, 1] }, o: { x: [0, 0], y: [0, 0] } },
              { t: delay + 30, s: [-5, 110] },
            ],
          },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Drop_${i}`,
    });
  }

  const layer = createShapeLayer(
    0,
    'rain',
    drops,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Snow Falling Animation
 * Gentle snowflakes drifting down
 */
export function createSnowAnimation(): LottieAnimation {
  const anim = createBaseAnimation('snow', 3);
  const totalFrames = anim.op;

  const flakes: any[] = [];
  for (let i = 0; i < 15; i++) {
    const x = 5 + Math.random() * 90;
    const size = 2 + Math.random() * 4;
    const delay = Math.floor(Math.random() * (totalFrames * 0.5));
    const drift = (Math.random() - 0.5) * 20;

    flakes.push({
      ty: 'gr',
      it: [
        {
          ty: 'el',
          p: { a: 0, k: [x, -5] },
          s: { a: 0, k: [size, size] },
          nm: 'Flake',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb('#FFFFFF') },
          o: { a: 0, k: 50 + Math.random() * 50 },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: {
            a: 1,
            k: [
              { t: delay, s: [0, 0], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: delay + 60, s: [drift / 2, 55], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: delay + 120, s: [drift, 110] },
            ],
          },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: {
            a: 1,
            k: [
              { t: delay, s: [0], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
              { t: delay + 120, s: [180] },
            ],
          },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Flake_${i}`,
    });
  }

  const layer = createShapeLayer(
    0,
    'snow',
    flakes,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Loading Spinner Animation
 * Brand-styled loading indicator with rotating dots
 */
export function createLoadingSpinnerAnimation(): LottieAnimation {
  const anim = createBaseAnimation('loading-spinner', 1.2);
  const totalFrames = anim.op;

  const dots: any[] = [];
  const dotCount = 8;
  for (let i = 0; i < dotCount; i++) {
    const angle = (i * 360 / dotCount) * (Math.PI / 180);
    const radius = 20;
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * radius;
    const delay = Math.floor(i * (totalFrames / dotCount));

    dots.push({
      ty: 'gr',
      it: [
        {
          ty: 'el',
          p: { a: 0, k: [x, y] },
          s: { a: 0, k: [6, 6] },
          nm: 'Dot',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb('#f15824') },
          o: {
            a: 1,
            k: [
              { t: delay, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: (delay + totalFrames / 2) % totalFrames, s: [20], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: (delay + totalFrames - 1) % totalFrames || totalFrames, s: [100] },
            ],
          },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: {
            a: 1,
            k: [
              { t: delay, s: [100, 100], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: (delay + totalFrames / 2) % totalFrames, s: [60, 60], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: (delay + totalFrames - 1) % totalFrames || totalFrames, s: [100, 100] },
            ],
          },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Dot_${i}`,
    });
  }

  const layer: LottieLayer = {
    ddd: 0,
    ind: 0,
    ty: 4,
    nm: 'spinner',
    sr: 1,
    ks: {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
      r: {
        a: 1,
        k: [
          { t: 0, s: [0], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
          { t: totalFrames, s: [360] },
        ],
      },
      o: { a: 0, k: 100 },
    },
    ao: 0,
    shapes: dots,
    ip: 0,
    op: totalFrames,
    st: 0,
    bm: 0,
  };

  anim.layers.push(layer);
  return anim;
}

/**
 * Confetti Burst Animation
 * Celebration/success animation with brand-colored confetti
 */
export function createConfettiBurstAnimation(): LottieAnimation {
  const anim = createBaseAnimation('confetti-burst', 2);
  const totalFrames = anim.op;

  const brandColors = ['#f15824', '#FFAA00', '#00AACC', '#FF0066', '#00AA77', '#9955CC'];
  const particles: any[] = [];

  for (let i = 0; i < 24; i++) {
    const angle = (Math.random() * 360) * (Math.PI / 180);
    const distance = 30 + Math.random() * 25;
    const endX = 50 + Math.cos(angle) * distance;
    const endY = 50 + Math.sin(angle) * distance;
    const color = brandColors[i % brandColors.length];
    const size = 3 + Math.random() * 4;
    const isRect = i % 3 === 0;

    const shape = isRect
      ? {
          ty: 'rc',
          p: { a: 0, k: [50, 50] },
          s: { a: 0, k: [size, size * 0.6] },
          r: { a: 0, k: 1 },
          nm: 'Rect',
        }
      : {
          ty: 'el',
          p: { a: 0, k: [50, 50] },
          s: { a: 0, k: [size, size] },
          nm: 'Circle',
        };

    particles.push({
      ty: 'gr',
      it: [
        shape,
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb(color) },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: {
            a: 1,
            k: [
              { t: 0, s: [50, 50], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
              { t: 30, s: [endX, endY - 10], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: totalFrames, s: [endX + (Math.random() - 0.5) * 10, endY + 30] },
            ],
          },
          a: { a: 0, k: [50, 50] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [0, 0], i: { x: [0.2, 0.2], y: [1.5, 1.5] }, o: { x: [0.8, 0.8], y: [0, 0] } },
              { t: 15, s: [100, 100], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: totalFrames, s: [50, 50] },
            ],
          },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
              { t: totalFrames, s: [360 + Math.random() * 360] },
            ],
          },
          o: {
            a: 1,
            k: [
              { t: 0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
              { t: 10, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: totalFrames * 0.7, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: totalFrames, s: [0] },
            ],
          },
        },
      ],
      nm: `Particle_${i}`,
    });
  }

  const layer = createShapeLayer(
    0,
    'confetti',
    particles,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Path Draw Animation
 * Animated travel path drawing itself on a map
 */
export function createPathDrawAnimation(): LottieAnimation {
  const anim = createBaseAnimation('path-draw', 2.5);
  const totalFrames = anim.op;

  // Winding path
  const pathShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: false,
            v: [[15, 80], [25, 60], [45, 70], [55, 40], [70, 55], [85, 25]],
            i: [[0, 0], [5, 0], [5, 5], [0, -10], [5, 5], [0, -5]],
            o: [[-5, -5], [5, 5], [0, -10], [5, 5], [0, -5], [0, 0]],
          },
        },
        nm: 'Path',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 2.5 },
        lc: 2,
        lj: 2,
        d: [
          { n: 'd', nm: 'dash', v: { a: 0, k: 4 } },
          { n: 'g', nm: 'gap', v: { a: 0, k: 3 } },
          { n: 'o', nm: 'offset', v: { a: 0, k: 0 } },
        ],
        nm: 'Stroke',
      },
      {
        ty: 'tm',
        s: { a: 0, k: 0 },
        e: {
          a: 1,
          k: [
            { t: 0, s: [0], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
            { t: totalFrames * 0.8, s: [100] },
          ],
        },
        o: { a: 0, k: 0 },
        nm: 'Trim',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Travel Path',
  };

  // Waypoint dots at each path vertex
  const waypoints = [[15, 80], [25, 60], [45, 70], [55, 40], [70, 55], [85, 25]];
  const waypointShapes: any[] = [pathShape];

  waypoints.forEach((point, i) => {
    const appearFrame = Math.floor((i / (waypoints.length - 1)) * totalFrames * 0.8);
    waypointShapes.push({
      ty: 'gr',
      it: [
        {
          ty: 'el',
          p: { a: 0, k: point },
          s: { a: 0, k: [6, 6] },
          nm: 'Dot',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb(i === waypoints.length - 1 ? '#f15824' : '#2b2b2a') },
          o: { a: 0, k: 100 },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: {
            a: 1,
            k: [
              { t: appearFrame, s: [0, 0], i: { x: [0.2, 0.2], y: [1.5, 1.5] }, o: { x: [0.8, 0.8], y: [0, 0] } },
              { t: appearFrame + 12, s: [130, 130], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: appearFrame + 20, s: [100, 100] },
            ],
          },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Waypoint_${i}`,
    });
  });

  const layer = createShapeLayer(
    0,
    'path-draw',
    waypointShapes,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Backpack Bounce Animation
 * Backpack with spring physics for travel theme
 */
export function createBackpackBounceAnimation(): LottieAnimation {
  const anim = createBaseAnimation('backpack-bounce', 1);
  const totalFrames = anim.op;

  // Backpack body
  const bodyShape = {
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50, 52] },
        s: { a: 0, k: [24, 30] },
        r: { a: 0, k: 4 },
        nm: 'Body',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Body',
  };

  // Top flap
  const flapShape = {
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50, 35] },
        s: { a: 0, k: [22, 8] },
        r: { a: 0, k: 3 },
        nm: 'Flap',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#2b2b2a') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Flap',
  };

  // Pocket
  const pocketShape = {
    ty: 'gr',
    it: [
      {
        ty: 'rc',
        p: { a: 0, k: [50, 58] },
        s: { a: 0, k: [16, 10] },
        r: { a: 0, k: 2 },
        nm: 'Pocket',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#FFAA00') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Pocket',
  };

  // Straps
  const strapShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: false,
            v: [[42, 40], [40, 68]],
            i: [[0, 0], [0, 0]],
            o: [[0, 0], [0, 0]],
          },
        },
        nm: 'Left Strap',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#2b2b2a') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 2 },
        lc: 2,
        lj: 2,
        nm: 'Stroke',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Straps',
  };

  const layer = createShapeLayer(
    0,
    'backpack',
    [strapShape, bodyShape, flapShape, pocketShape],
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: {
        a: 1,
        k: [
          { t: 0, s: [0, 0], i: { x: [0.2, 0.2], y: [1.5, 1.5] }, o: { x: [0.8, 0.8], y: [0, 0] } },
          { t: 15, s: [110, 90], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 25, s: [95, 105], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 35, s: [102, 98], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: 45, s: [100, 100] },
        ],
      } as any,
      r: {
        a: 1,
        k: [
          { t: 0, s: [-15], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
          { t: 20, s: [8], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 35, s: [-3], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: 45, s: [0] },
        ],
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Star Twinkle Animation
 * Night sky stars twinkling at different intervals
 */
export function createStarTwinkleAnimation(): LottieAnimation {
  const anim = createBaseAnimation('star-twinkle', 4);
  const totalFrames = anim.op;

  const stars: any[] = [];
  const positions = [
    [15, 15], [35, 10], [55, 20], [75, 12], [90, 25],
    [10, 40], [30, 35], [50, 45], [70, 38], [85, 50],
    [20, 60], [40, 55], [60, 65], [80, 58], [25, 80],
    [45, 75], [65, 85], [85, 78],
  ];

  positions.forEach((pos, i) => {
    const size = 2 + Math.random() * 3;
    const twinkleOffset = Math.floor(Math.random() * totalFrames);
    const twinkleDuration = 30 + Math.floor(Math.random() * 30);

    // 4-pointed star shape
    const starPoints = [];
    for (let p = 0; p < 8; p++) {
      const pAngle = (p * 45 - 90) * (Math.PI / 180);
      const r = p % 2 === 0 ? size : size * 0.3;
      starPoints.push([pos[0] + Math.cos(pAngle) * r, pos[1] + Math.sin(pAngle) * r]);
    }

    stars.push({
      ty: 'gr',
      it: [
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              c: true,
              v: starPoints,
              i: starPoints.map(() => [0, 0]),
              o: starPoints.map(() => [0, 0]),
            },
          },
          nm: 'Star',
        },
        {
          ty: 'fl',
          c: { a: 0, k: hexToRgb('#FFAA00') },
          o: {
            a: 1,
            k: [
              { t: twinkleOffset, s: [30], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: twinkleOffset + twinkleDuration, s: [100], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
              { t: twinkleOffset + twinkleDuration * 2, s: [30] },
            ],
          },
          r: 1,
          nm: 'Fill',
        },
        {
          ty: 'tr',
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: {
            a: 1,
            k: [
              { t: twinkleOffset, s: [80, 80], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: twinkleOffset + twinkleDuration, s: [120, 120], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
              { t: twinkleOffset + twinkleDuration * 2, s: [80, 80] },
            ],
          },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
      nm: `Star_${i}`,
    });
  });

  const layer = createShapeLayer(
    0,
    'stars',
    stars,
    {
      p: { a: 0, k: [50, 50, 0] },
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Z-Man Flying Animation
 * Brand mascot superhero flying across the screen
 */
export function createZManFlyingAnimation(): LottieAnimation {
  const anim = createBaseAnimation('zman-flying', 2);
  const totalFrames = anim.op;

  // Simplified Z-Man body (flying pose)
  const bodyShape = {
    ty: 'gr',
    it: [
      {
        ty: 'el',
        p: { a: 0, k: [50, 48] },
        s: { a: 0, k: [10, 10] },
        nm: 'Head',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#FFCC77') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Skin',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Head',
  };

  // Suit body
  const suitShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: true,
            v: [[45, 53], [50, 50], [55, 53], [58, 65], [42, 65]],
            i: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
            o: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
          },
        },
        nm: 'Suit',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#0066CC') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Suit',
  };

  // Cape
  const capeShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 1,
          k: [
            {
              t: 0,
              s: [{
                c: true,
                v: [[47, 53], [40, 62], [35, 70], [48, 65], [55, 53]],
                i: [[0, 0], [0, 0], [5, 0], [0, 0], [0, 0]],
                o: [[-3, 2], [-2, 3], [5, 0], [2, -3], [0, 0]],
              }],
              i: { x: 0.4, y: 1 },
              o: { x: 0.6, y: 0 },
            },
            {
              t: 30,
              s: [{
                c: true,
                v: [[47, 53], [38, 64], [32, 72], [47, 66], [55, 53]],
                i: [[0, 0], [0, 0], [6, 0], [0, 0], [0, 0]],
                o: [[-4, 2], [-3, 3], [6, 0], [3, -3], [0, 0]],
              }],
              i: { x: 0.4, y: 1 },
              o: { x: 0.6, y: 0 },
            },
            {
              t: 60,
              s: [{
                c: true,
                v: [[47, 53], [40, 62], [35, 70], [48, 65], [55, 53]],
                i: [[0, 0], [0, 0], [5, 0], [0, 0], [0, 0]],
                o: [[-3, 2], [-2, 3], [5, 0], [2, -3], [0, 0]],
              }],
            },
          ],
        },
        nm: 'Cape',
      },
      {
        ty: 'fl',
        c: { a: 0, k: hexToRgb('#f15824') },
        o: { a: 0, k: 100 },
        r: 1,
        nm: 'Fill',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Cape',
  };

  // Z emblem on chest
  const zShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: false,
            v: [[48, 55], [52, 55], [48, 60], [52, 60]],
            i: [[0, 0], [0, 0], [0, 0], [0, 0]],
            o: [[0, 0], [0, 0], [0, 0], [0, 0]],
          },
        },
        nm: 'Z',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#FFAA00') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 1.5 },
        lc: 2,
        lj: 2,
        nm: 'Stroke',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Z Emblem',
  };

  // Flying arm (extended forward)
  const armShape = {
    ty: 'gr',
    it: [
      {
        ty: 'sh',
        ks: {
          a: 0,
          k: {
            c: false,
            v: [[53, 55], [62, 48]],
            i: [[0, 0], [0, 0]],
            o: [[3, -2], [0, 0]],
          },
        },
        nm: 'Arm',
      },
      {
        ty: 'st',
        c: { a: 0, k: hexToRgb('#0066CC') },
        o: { a: 0, k: 100 },
        w: { a: 0, k: 3 },
        lc: 2,
        lj: 2,
        nm: 'Stroke',
      },
      {
        ty: 'tr',
        p: { a: 0, k: [0, 0] },
        a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] },
        r: { a: 0, k: 0 },
        o: { a: 0, k: 100 },
      },
    ],
    nm: 'Arm',
  };

  const layer = createShapeLayer(
    0,
    'zman',
    [capeShape, suitShape, bodyShape, zShape, armShape],
    {
      p: {
        a: 1,
        k: [
          { t: 0, s: [-20, 70], i: { x: [0.2, 0.2], y: [1, 1] }, o: { x: [0.8, 0.8], y: [0, 0] } },
          { t: totalFrames * 0.5, s: [50, 45], i: { x: [0.4, 0.4], y: [1, 1] }, o: { x: [0.6, 0.6], y: [0, 0] } },
          { t: totalFrames, s: [120, 25] },
        ],
      } as any,
      a: { a: 0, k: [50, 50, 0] },
      s: { a: 0, k: [100, 100, 100] },
      r: {
        a: 1,
        k: [
          { t: 0, s: [15], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames * 0.3, s: [-20], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames * 0.7, s: [-25], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
          { t: totalFrames, s: [-30] },
        ],
      } as any,
    },
    0,
    totalFrames
  );

  anim.layers.push(layer);
  return anim;
}

/**
 * Export all animation generators
 */
export const animations = {
  logoAssembly: createLogoAssemblyAnimation,
  logoPulse: createLogoPulseAnimation,
  logoRotate: createLogoRotateAnimation,
  logoDraw: createLogoDrawAnimation,
  iconBounce: createIconBounceAnimation,
  staggeredReveal: createStaggeredRevealAnimation,
  wave: createWaveAnimation,
  compassSpin: createCompassSpinAnimation,
  campfire: createCampfireAnimation,
  treeSway: createTreeSwayAnimation,
  sunRays: createSunRaysAnimation,
  birdFlight: createBirdFlightAnimation,
  mountainParallax: createMountainParallaxAnimation,
  gondFlow: createGondFlowAnimation,
  khovarPulse: createKhovarPulseAnimation,
  rain: createRainAnimation,
  snow: createSnowAnimation,
  loadingSpinner: createLoadingSpinnerAnimation,
  confettiBurst: createConfettiBurstAnimation,
  pathDraw: createPathDrawAnimation,
  backpackBounce: createBackpackBounceAnimation,
  starTwinkle: createStarTwinkleAnimation,
  zManFlying: createZManFlyingAnimation,
};

export type AnimationName = keyof typeof animations;
