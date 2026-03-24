import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = 'hidden';

    // Simulate loading progress
    const duration = 2500; // 2.5 seconds total loading time
    const interval = 20; // update every 20ms
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      
      // Add a little easing to the progress for a more natural feel
      const easedProgress = Math.round(100 - (100 - newProgress) * (100 - newProgress) / 100);
      
      setProgress(easedProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsComplete(true);
          // Trigger the app reveal slightly before the preloader fully unmounts
          setTimeout(() => {
            document.body.style.overflow = 'auto';
            onComplete();
          }, 200);
          
          setTimeout(() => {
            setIsVisible(false);
          }, 1000); // Wait for exit animation to finish before unmounting
        }, 400); // Small pause at 100% before exit
      }
    }, interval);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'auto';
    };
  }, []); // Empty dependency array so it only runs once

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          animate={isComplete ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary pointer-events-none"
        >
          <div className="relative flex flex-col items-center">
            {/* Main Text Container */}
            <motion.div
              animate={isComplete ? { scale: 20, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase"
            >
              {/* Outlined Text (Background) */}
              <span
                className="text-transparent absolute inset-0 block"
                style={{
                  WebkitTextStroke: '1px rgba(0, 0, 0, 0.1)',
                }}
              >
                FLUX.STUDIO
              </span>

              {/* Filled Text (Foreground) */}
              <span
                className="text-gray-900 relative z-10 whitespace-nowrap block"
                style={{
                  clipPath: `inset(0 ${100 - progress}% 0 0)`,
                  transition: 'clip-path 0.1s linear',
                }}
              >
                FLUX.STUDIO
              </span>
            </motion.div>

            {/* Percentage Counter */}
            <motion.div
              animate={isComplete ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8 text-gray-500 font-mono text-xs tracking-[0.2em] uppercase"
            >
              loading... {progress}%
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
