/**
 * ZOSTEL MOTION WRAPPERS
 *
 * Framer Motion powered animation components for scroll-triggered reveals,
 * gesture interactions, and reusable motion patterns.
 */

import React from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import {
  fadeUpVariants,
  scaleBounceVariants,
  slideLeftVariants,
  slideRightVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverVariants,
  floatVariants,
  pulseGlowVariants,
  shakeVariants,
  springs,
  scrollViewport,
} from '../../lib/animation-presets';

// ============================================
// SCROLL-TRIGGERED REVEAL
// ============================================

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'scaleBounce' | 'slideLeft' | 'slideRight';
  delay?: number;
  className?: string;
  once?: boolean;
}

const variantMap: Record<string, Variants> = {
  fadeUp: fadeUpVariants,
  scaleBounce: scaleBounceVariants,
  slideLeft: slideLeftVariants,
  slideRight: slideRightVariants,
};

/**
 * Wraps children in a scroll-triggered animation.
 * Content animates in when it enters the viewport.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'fadeUp',
  delay = 0,
  className = '',
  once = true,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, {
    once,
    margin: scrollViewport.margin,
    amount: scrollViewport.amount,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variantMap[variant]}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============================================
// STAGGERED LIST
// ============================================

interface StaggerListProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Container that staggers the entrance of its children.
 * Each direct child animates in with a delay offset.
 */
export const StaggerList: React.FC<StaggerListProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: scrollViewport.margin,
    amount: scrollViewport.amount,
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Item to be used inside StaggerList.
 */
export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div variants={staggerItemVariants} className={className}>
    {children}
  </motion.div>
);

// ============================================
// INTERACTIVE CARD
// ============================================

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * Card component with hover lift, tap scale, and smooth shadow transitions.
 */
export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  onClick,
}) => (
  <motion.div
    initial="rest"
    whileHover="hover"
    whileTap="tap"
    variants={cardHoverVariants}
    className={`cursor-pointer ${className}`}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

// ============================================
// AMBIENT ANIMATIONS
// ============================================

interface FloatingProps {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}

/**
 * Wraps content in a gentle floating/bobbing motion.
 */
export const Floating: React.FC<FloatingProps> = ({
  children,
  className = '',
  amplitude = 8,
  duration = 3,
}) => (
  <motion.div
    animate={{
      y: [0, -amplitude, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Wraps content in a pulsing glow effect.
 */
export const PulseGlow: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div variants={pulseGlowVariants} animate="animate" className={className}>
    {children}
  </motion.div>
);

/**
 * Continuous rotation animation.
 */
export const Spinner: React.FC<{
  children: React.ReactNode;
  className?: string;
  duration?: number;
}> = ({ children, className = '', duration = 8 }) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration, repeat: Infinity, ease: 'linear' }}
    className={className}
  >
    {children}
  </motion.div>
);

// ============================================
// GESTURE ANIMATIONS
// ============================================

/**
 * Shake/wiggle animation triggered on demand.
 */
export const Shake: React.FC<{
  children: React.ReactNode;
  className?: string;
  trigger?: boolean;
}> = ({ children, className = '', trigger = false }) => (
  <motion.div
    animate={trigger ? 'animate' : undefined}
    variants={shakeVariants}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Tap-to-bounce interactive element.
 */
export const TapBounce: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => (
  <motion.div
    whileTap={{ scale: 0.92 }}
    whileHover={{ scale: 1.05 }}
    transition={springs.bouncy}
    className={`cursor-pointer ${className}`}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

// ============================================
// PAGE TRANSITIONS
// ============================================

/**
 * Page transition wrapper for route changes.
 */
export const PageTransition: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{
      duration: 0.4,
      ease: [0, 0, 0.2, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);

// ============================================
// NUMBER COUNTER
// ============================================

interface CountUpProps {
  from?: number;
  to: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

/**
 * Animated number counter that counts up when visible.
 */
export const CountUp: React.FC<CountUpProps> = ({
  from = 0,
  to,
  duration = 2,
  className = '',
  suffix = '',
  prefix = '',
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = React.useState(from);

  React.useEffect(() => {
    if (!isInView) return;

    const startTime = Date.now();
    const endTime = startTime + duration * 1000;

    const tick = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(from + (to - from) * eased));

      if (now < endTime) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, from, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}{count}{suffix}
    </span>
  );
};

// ============================================
// TEXT REVEAL
// ============================================

interface TextRevealProps {
  text: string;
  className?: string;
  letterDelay?: number;
}

/**
 * Character-by-character text reveal animation.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  className = '',
  letterDelay = 0.03,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: letterDelay } },
      }}
      className={className}
      aria-label={text}
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0 },
          }}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
};

// ============================================
// PARALLAX SCROLL
// ============================================

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

/**
 * Simple parallax effect based on scroll position.
 * speed > 0 moves slower than scroll (background feel)
 * speed < 0 moves faster than scroll (foreground feel)
 */
export const Parallax: React.FC<ParallaxProps> = ({
  children,
  className = '',
  speed = 0.5,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [offset, setOffset] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const scrolled = window.innerHeight - rect.top;
      setOffset(scrolled * speed * 0.1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: offset }}>
        {children}
      </motion.div>
    </div>
  );
};
