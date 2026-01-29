import React, { useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web';

// Fix for CommonJS module - derive type from lottie.loadAnimation return type
type AnimationItem = ReturnType<typeof lottie.loadAnimation>;

interface LottiePlayerProps {
  animationData: object;
  loop?: boolean;
  autoplay?: boolean;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  onComplete?: () => void;
}

/**
 * LottiePlayer Component
 * Renders Lottie animations using lottie-web
 */
export const LottiePlayer: React.FC<LottiePlayerProps> = ({
  animationData,
  loop = true,
  autoplay = true,
  speed = 1,
  className = '',
  style,
  onComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Destroy previous animation if exists
    if (animationRef.current) {
      animationRef.current.destroy();
    }

    // Create new animation
    animationRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop,
      autoplay,
      animationData,
    });

    // Set speed
    animationRef.current.setSpeed(speed);

    // Handle completion
    if (onComplete) {
      animationRef.current.addEventListener('complete', onComplete);
    }

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [animationData, loop, autoplay, speed, onComplete]);

  return <div ref={containerRef} className={className} style={style} />;
};

/**
 * Controlled LottiePlayer with play/pause/progress controls
 */
interface ControlledLottiePlayerProps extends LottiePlayerProps {
  showControls?: boolean;
}

export const ControlledLottiePlayer: React.FC<ControlledLottiePlayerProps> = ({
  animationData,
  loop = true,
  autoplay = true,
  speed: initialSpeed = 1,
  className = '',
  style,
  showControls = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [speed, setSpeed] = useState(initialSpeed);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    if (animationRef.current) {
      animationRef.current.destroy();
    }

    animationRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop,
      autoplay,
      animationData,
    });

    animationRef.current.setSpeed(speed);

    // Update progress
    animationRef.current.addEventListener('enterFrame', () => {
      if (animationRef.current) {
        const currentFrame = animationRef.current.currentFrame;
        const totalFrames = animationRef.current.totalFrames;
        setProgress((currentFrame / totalFrames) * 100);
      }
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [animationData, loop, autoplay, speed]);

  const togglePlay = () => {
    if (!animationRef.current) return;

    if (isPlaying) {
      animationRef.current.pause();
    } else {
      animationRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    if (animationRef.current) {
      animationRef.current.setSpeed(newSpeed);
    }
  };

  const restart = () => {
    if (animationRef.current) {
      animationRef.current.goToAndPlay(0, true);
      setIsPlaying(true);
    }
  };

  return (
    <div className={`${className}`}>
      <div ref={containerRef} style={style} />

      {showControls && (
        <div className="mt-4 space-y-3">
          {/* Progress bar */}
          <div className="w-full h-1 bg-zostel-beige rounded-full overflow-hidden">
            <div
              className="h-full bg-zostel-orange transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-zostel-grey text-white hover:bg-zostel-orange transition-colors"
            >
              {isPlaying ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              )}
            </button>

            <button
              onClick={restart}
              className="p-2 rounded-full bg-zostel-beige text-zostel-grey hover:bg-zostel-grey hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 4v6h6M23 20v-6h-6" />
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
              </svg>
            </button>

            {/* Speed control */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-zostel-grey/60">Speed:</span>
              {[0.5, 1, 1.5, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => handleSpeedChange(s)}
                  className={`px-2 py-1 rounded text-xs font-bold transition-colors ${
                    speed === s
                      ? 'bg-zostel-orange text-white'
                      : 'bg-zostel-beige text-zostel-grey hover:bg-zostel-orange/20'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LottiePlayer;
