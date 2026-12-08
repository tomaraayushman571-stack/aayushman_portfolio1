import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  sceneReady: boolean;
  onComplete: () => void;
}

export default function Preloader({ sceneReady, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setProgress(100);
      setIsVisible(false);
      onComplete();
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      // Smoothly ramp to 92 while waiting on WebGL scene, then finish to 100
      const ceiling = sceneReady ? 100 : 90;
      const step = sceneReady ? Math.max(4, Math.ceil((100 - current) * 0.28)) : 5;
      current = Math.min(ceiling, current + step);
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setIsVisible(false);
          onComplete();
        }, 260);
      }
    }, 32);

    // Failsafe cap so the loading page never blocks access longer than 1.8s
    const failsafe = window.setTimeout(() => {
      window.clearInterval(interval);
      setProgress(100);
      setIsVisible(false);
      onComplete();
    }, 1800);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(failsafe);
    };
  }, [sceneReady, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#07080B] px-6 py-10 text-[#F4F5F7]"
        >
          {/* Top quiet brand identifier */}
          <div className="w-full max-w-6xl flex items-center justify-between text-xs text-[#98A2B3]">
            <span>Aayushman Tomar</span>
            <button
              type="button"
              onClick={() => {
                setIsVisible(false);
                onComplete();
              }}
              className="px-3 py-1.5 text-xs text-[#98A2B3] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Skip Intro
            </button>
          </div>

          {/* Center kinetic geometric orbital ring & identity */}
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <motion.svg
                viewBox="0 0 120 120"
                className="w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeDasharray="82 245"
                  strokeLinecap="round"
                />
              </motion.svg>
              <motion.svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <polygon
                  points="60,22 92,41 92,79 60,98 28,79 28,41"
                  fill="none"
                  stroke="rgba(214,195,163,0.45)"
                  strokeWidth="1"
                />
              </motion.svg>
              <span className="absolute font-mono text-sm font-medium tabular-nums text-[#F4F5F7]">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                Aayushman Tomar
              </p>
              <p className="text-xs sm:text-sm text-[#98A2B3]">
                Computer Science (AI) · Cyber Security · Web Development
              </p>
            </div>
          </div>

          {/* Bottom hairline progress track (compositor scaleX only) */}
          <div className="w-full max-w-md space-y-2">
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#3B82F6] origin-left transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#98A2B3] font-mono tabular-nums">
              <span>Vedam School of Technology · ADYPU</span>
              <span>{progress < 100 ? 'Preparing 3D Stage' : 'Ready'}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
