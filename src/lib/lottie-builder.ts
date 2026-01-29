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
};

export type AnimationName = keyof typeof animations;
