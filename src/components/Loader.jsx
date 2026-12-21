import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMonogram, CINEMA_EASE } from './MotionPrimitives';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1650;
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 280);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  const timecodeFrames = String(Math.floor((progress / 100) * 24)).padStart(2, '0');
  const timecodeSecs = String(Math.floor((progress / 100) * 3)).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinevibes-loader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-obsidian px-6 py-10 overflow-hidden"
          role="status"
          aria-label="Loading Creative Cuts by CineVibes"
        >
          {/* Subtle fluted light streaks echoing hero */}
          <div className="pointer-events-none absolute inset-0 fluted-glass opacity-55" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(198,167,107,0.16) 0%, rgba(8,8,8,0.92) 60%)',
            }}
          />

          {/* Top viewfinder chrome */}
          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-silver/70">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              REC · 24FPS
            </span>
            <span>00:00:{timecodeSecs}:{timecodeFrames}</span>
          </div>

          {/* Center animated emblem & brand wordmark */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.78, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.85, ease: CINEMA_EASE }}
              className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-charcoal/70"
            >
              <BrandMonogram className="h-8 w-8 text-white" />
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: 0.12, ease: CINEMA_EASE }}
                className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.06em] text-white"
              >
                CREATIVE CUTS
              </motion.h1>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={{ y: '120%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.28, ease: CINEMA_EASE }}
                className="font-serif italic text-xl sm:text-2xl tracking-[0.14em] text-gold"
              >
                by CineVibes
              </motion.p>
            </div>

            {/* Golden shutter progress line */}
            <div className="mt-9 w-56 sm:w-72">
              <div className="h-[1px] w-full bg-white/15 overflow-hidden">
                <motion.div
                  className="h-full bg-gold shadow-[0_0_12px_rgba(198,167,107,0.9)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-silver">
                <span>PREPARING REEL</span>
                <span className="text-gold">{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>
          </div>

          {/* Bottom studio signature */}
          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-silver/60">
            <span>2.39:1 ANAMORPHIC</span>
            <span>EST. CINEMA STUDIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
