import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { parseVideoSource, formatTimecode } from '../utils/videoUtils';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

export default function Showreel({ onOpenFullscreen }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [frameIdx, setFrameIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const parsed = parseVideoSource(STUDIO_INFO.showreelVideoUrl);
  const frames = STUDIO_INFO.showreelFrames;

  // Scroll-linked expanding cinema letterbox effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const stageRadius = useTransform(scrollYProgress, [0, 1], [24, 2]);

  useEffect(() => {
    if (parsed.type !== 'preview' || !isPlaying) return;
    const t = setInterval(() => setElapsed((prev) => (prev + 0.2) % 60), 200);
    const f = setInterval(() => setFrameIdx((prev) => (prev + 1) % frames.length), 3200);
    return () => {
      clearInterval(t);
      clearInterval(f);
    };
  }, [parsed.type, isPlaying, frames.length]);

  const togglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (videoRef.current) {
      if (next) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 fluted-glass-subtle opacity-30" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-16 flex flex-col items-center text-center">
          <SectionEyebrow index="04" label="Studio Showreel · 2026" />
          <h2 className="mt-5 max-w-5xl font-display text-3xl sm:text-5xl lg:text-[4.2rem] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] text-white">
            <MaskReveal>More Than Just Videos.</MaskReveal>
            <MaskReveal delay={0.12}>
              <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                It&apos;s An Experience.
              </span>
            </MaskReveal>
          </h2>
        </div>

        {/* Full-width Expanding Cinema Showreel Player */}
        <motion.div
          style={{ scale: stageScale, borderRadius: stageRadius }}
          className="relative mx-auto aspect-[16/9] w-full overflow-hidden border border-gold/25 bg-charcoal shadow-[0_36px_120px_rgba(0,0,0,0.8)]"
          data-cursor={isPlaying ? 'PAUSE' : 'PLAY'}
        >
          {parsed.type === 'mp4' ? (
            <video
              ref={videoRef}
              src={parsed.src}
              poster={STUDIO_INFO.showreelPoster}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onClick={togglePlay}
              className="h-full w-full object-cover"
            />
          ) : parsed.type === 'youtube' || parsed.type === 'vimeo' || parsed.type === 'gdrive' ? (
            <iframe
              src={parsed.embedUrl}
              title="Creative Cuts by CineVibes Showreel"
              className="h-full w-full border-0"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          ) : (
            <div onClick={togglePlay} className="relative h-full w-full cursor-pointer">
              <AnimatePresence mode="wait">
                <motion.img
                  key={frameIdx}
                  src={frames[frameIdx]}
                  alt={`CineVibes Showreel Frame ${frameIdx + 1}`}
                  initial={{ opacity: 0.25, scale: 1.07 }}
                  animate={{ opacity: 1, scale: isPlaying ? 1.0 : 1.02 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 1.1, ease: CINEMA_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/15 to-obsidian/45" />
              <div className="pointer-events-none absolute inset-0 fluted-glass opacity-35 mix-blend-overlay" />
            </div>
          )}

          {/* Top Anamorphic HUD */}
          <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em] text-white/85 sm:inset-x-8 sm:top-7">
            <span className="inline-flex items-center gap-2 rounded-full glass-surface px-3 py-1">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-gold ${isPlaying ? 'animate-pulse' : ''}`}
              />
              {isPlaying ? 'Playing Reel' : 'Paused'}
            </span>
            <span className="hidden sm:inline text-gold">
              TC {formatTimecode(elapsed)} · 24FPS
            </span>
          </div>

          {/* Center Play/Pause Overlay Button */}
          {parsed.type !== 'youtube' && parsed.type !== 'vimeo' && parsed.type !== 'gdrive' && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
              className={`absolute left-1/2 top-1/2 flex h-20 w-20 sm:h-24 sm:w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-obsidian/55 text-gold backdrop-blur-md transition-all duration-500 ease-cinema hover:scale-110 hover:bg-gold hover:text-obsidian ${
                isPlaying ? 'opacity-0 hover:opacity-100 focus:opacity-100' : 'opacity-100'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-7 w-7 fill-current" />
              ) : (
                <Play className="h-7 w-7 fill-current ml-1" />
              )}
            </button>
          )}

          {/* Bottom Control Bar */}
          {parsed.type !== 'youtube' && parsed.type !== 'vimeo' && parsed.type !== 'gdrive' && (
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-5 pb-5 pt-10 sm:px-8 sm:pb-7 bg-gradient-to-t from-obsidian/95 via-obsidian/60 to-transparent">
              {/* Progress Bar */}
              <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                <motion.div
                  className="h-full bg-gold shadow-[0_0_12px_rgba(198,167,107,0.85)]"
                  animate={{
                    width:
                      parsed.type === 'preview'
                        ? `${((frameIdx + 1) / frames.length) * 100}%`
                        : '100%',
                  }}
                  transition={{ duration: 0.7, ease: CINEMA_EASE }}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-obsidian transition-colors hover:bg-gold-light"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    )}
                  </button>

                  {parsed.type === 'mp4' && (
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/50 text-white transition-colors hover:border-gold hover:text-gold"
                      aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  )}

                  <span className="hidden sm:inline font-serif italic text-lg text-white/90">
                    Creative Cuts by CineVibes — Anthology Reel
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenFullscreen}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-obsidian/55 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Theater Mode</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-silver/70">
          {parsed.type === 'preview'
            ? 'Sample reel preview · Add your showreel MP4, YouTube, or Vimeo URL inside src/data/portfolioData.js'
            : 'Directed & Graded by Creative Cuts by CineVibes'}
        </p>
      </div>
    </section>
  );
}
