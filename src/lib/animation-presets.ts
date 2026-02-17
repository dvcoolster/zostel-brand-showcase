/**
 * ZOSTEL ANIMATION PRESETS
 *
 * Reusable animation configurations, spring physics, easing curves,
 * and timing utilities for consistent motion across the brand system.
 *
 * Works with Framer Motion, CSS animations, and Lottie builders.
 */

// ============================================
// EASING CURVES
// ============================================

/** Brand-approved cubic-bezier easing curves */
export const easings = {
  /** Standard ease for most transitions */
  standard: [0.4, 0, 0.2, 1] as const,
  /** Entrance animations - elements appearing */
  enter: [0, 0, 0.2, 1] as const,
  /** Exit animations - elements disappearing */
  exit: [0.4, 0, 1, 1] as const,
  /** Emphasis/attention-grabbing motion */
  emphasis: [0.4, 0, 0.6, 1] as const,
  /** Bounce effect with overshoot */
  bounce: [0.34, 1.56, 0.64, 1] as const,
  /** Elastic snap-back */
  elastic: [0.68, -0.55, 0.27, 1.55] as const,
  /** Smooth deceleration */
  decelerate: [0, 0, 0.2, 1] as const,
  /** Quick start, slow finish */
  accelerate: [0.4, 0, 1, 1] as const,
  /** Sharp and snappy */
  sharp: [0.4, 0, 0.6, 1] as const,
} as const;

/** CSS cubic-bezier string versions */
export const cssEasings = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  enter: 'cubic-bezier(0, 0, 0.2, 1)',
  exit: 'cubic-bezier(0.4, 0, 1, 1)',
  emphasis: 'cubic-bezier(0.4, 0, 0.6, 1)',
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  elastic: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
  decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
  accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
} as const;

// ============================================
// SPRING PHYSICS
// ============================================

/** Framer Motion spring configurations */
export const springs = {
  /** Gentle, natural motion (cards, panels) */
  gentle: { type: 'spring' as const, stiffness: 120, damping: 14, mass: 1 },
  /** Bouncy, playful motion (icons, badges) */
  bouncy: { type: 'spring' as const, stiffness: 300, damping: 10, mass: 0.8 },
  /** Stiff, responsive motion (toggles, buttons) */
  stiff: { type: 'spring' as const, stiffness: 400, damping: 30, mass: 1 },
  /** Wobbly, attention-grabbing (notifications) */
  wobbly: { type: 'spring' as const, stiffness: 180, damping: 8, mass: 1 },
  /** Slow, elegant motion (page transitions) */
  slow: { type: 'spring' as const, stiffness: 80, damping: 20, mass: 1.2 },
  /** Snappy micro-interaction */
  snap: { type: 'spring' as const, stiffness: 500, damping: 25, mass: 0.5 },
  /** Smooth float/hover effect */
  float: { type: 'spring' as const, stiffness: 60, damping: 12, mass: 1.5 },
} as const;

// ============================================
// DURATION TOKENS
// ============================================

/** Duration scale in milliseconds */
export const durations = {
  instant: 100,
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
  /** For entrance animations */
  entrance: 400,
  /** For exit animations */
  exit: 250,
  /** For page transitions */
  page: 600,
  /** For loading indicators */
  loading: 1200,
  /** For ambient loops */
  ambient: 3000,
} as const;

// ============================================
// FRAMER MOTION VARIANTS
// ============================================

/** Fade in/out variants */
export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: durations.normal / 1000, ease: easings.standard },
  },
  exit: {
    opacity: 0,
    transition: { duration: durations.exit / 1000, ease: easings.exit },
  },
};

/** Fade up entrance (the Zostel signature entrance) */
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.entrance / 1000, ease: easings.enter },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: durations.exit / 1000, ease: easings.exit },
  },
};

/** Scale bounce entrance */
export const scaleBounceVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springs.bouncy,
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: durations.exit / 1000 },
  },
};

/** Slide in from left */
export const slideLeftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: durations.entrance / 1000, ease: easings.enter },
  },
  exit: {
    opacity: 0,
    x: 40,
    transition: { duration: durations.exit / 1000, ease: easings.exit },
  },
};

/** Slide in from right */
export const slideRightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: durations.entrance / 1000, ease: easings.enter },
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: durations.exit / 1000, ease: easings.exit },
  },
};

/** Staggered children container */
export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/** Staggered child item (pair with staggerContainerVariants) */
export const staggerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.entrance / 1000, ease: easings.enter },
  },
};

/** Card hover effect */
export const cardHoverVariants = {
  rest: { scale: 1, y: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
  hover: {
    scale: 1.02,
    y: -4,
    boxShadow: '0 10px 25px rgba(43, 43, 42, 0.15)',
    transition: springs.gentle,
  },
  tap: {
    scale: 0.98,
    transition: springs.stiff,
  },
};

/** Float/bob animation (infinite loop) */
export const floatVariants = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/** Pulse glow animation */
export const pulseGlowVariants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.85, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/** Rotate continuous */
export const rotateVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

/** Shake/wiggle attention animation */
export const shakeVariants = {
  animate: {
    x: [0, -4, 4, -4, 4, 0],
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
};

// ============================================
// SCROLL ANIMATION CONFIGS
// ============================================

/** Default viewport detection for scroll-triggered animations */
export const scrollViewport = {
  once: true,
  margin: '-80px',
  amount: 0.3 as const,
};

/** Scroll-triggered fade up with stagger support */
export const scrollFadeUp = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: scrollViewport,
  variants: fadeUpVariants,
};

/** Scroll-triggered scale bounce */
export const scrollScaleBounce = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: scrollViewport,
  variants: scaleBounceVariants,
};

// ============================================
// TRANSITION PRESETS
// ============================================

/** Quick transition for micro-interactions */
export const quickTransition = {
  duration: durations.fast / 1000,
  ease: easings.sharp,
};

/** Standard transition for most animations */
export const standardTransition = {
  duration: durations.normal / 1000,
  ease: easings.standard,
};

/** Slow transition for page-level animations */
export const pageTransition = {
  duration: durations.page / 1000,
  ease: easings.standard,
};

// ============================================
// GESTURE PRESETS
// ============================================

/** Standard button tap effect */
export const tapGesture = {
  whileTap: { scale: 0.95 },
  transition: springs.stiff,
};

/** Hover lift effect */
export const hoverLiftGesture = {
  whileHover: { y: -4, scale: 1.02 },
  transition: springs.gentle,
};

/** Interactive card gestures */
export const cardGestures = {
  whileHover: { y: -6, scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: springs.gentle,
};

// ============================================
// UTILITY HELPERS
// ============================================

/** Generate stagger delay for an item at given index */
export function staggerDelay(index: number, baseDelay: number = 0.08): number {
  return index * baseDelay;
}

/** Create a transition with stagger for container children */
export function createStaggerTransition(
  staggerMs: number = 80,
  delayMs: number = 100
) {
  return {
    staggerChildren: staggerMs / 1000,
    delayChildren: delayMs / 1000,
  };
}

/** Generate CSS animation string */
export function cssAnimation(
  name: string,
  duration: number = durations.normal,
  easing: keyof typeof cssEasings = 'standard',
  options: {
    delay?: number;
    iterations?: number | 'infinite';
    direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
    fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
  } = {}
): string {
  const {
    delay = 0,
    iterations = 1,
    direction = 'normal',
    fillMode = 'forwards',
  } = options;

  return `${name} ${duration}ms ${cssEasings[easing]} ${delay}ms ${iterations} ${direction} ${fillMode}`;
}
