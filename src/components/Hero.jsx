import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Volume2, VolumeX, Play, ArrowDown, Film } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { parseVideoSource } from '../utils/videoUtils';
import { CINEMA_EASE, SplitPillButton } from './MotionPrimitives';

const HERO_SERVICE_PILLS = [
  { label: 'Wedding', category: 'Wedding' },
  { label: 'Model Shoot', category: 'Model Shoot' },
  { label: 'Marketing', category: 'Marketing' },
  { label: 'Documentary', category: 'Documentary' },
  { label: 'Corporate', category: 'Corporate' },
];

export default function Hero({ ready, onSelectCategory, onOpenShowreel }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const parsedHeroVideo = parseVideoSource(STUDIO_INFO.heroVideoUrl);

  // Scroll-driven cinematic parallax & depth choreography
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const titleXLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const titleXRight = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
  const heroFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Subtle mouse-driven depth parallax for studio fluted glass + center composition
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const visualX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const visualY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePillCategory = (category) => {
    if (onSelectCategory) onSelectCategory(category);
    scrollTo('portfolio');
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-obsidian pt-20 pb-6 sm:pt-24 sm:pb-8"
    >
      {/* Layer 1: Full-screen Background Video / Cinematic Key Visual with Scroll + Mouse Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <motion.div style={{ x: visualX, y: visualY }} className="relative h-full w-full">
          {parsedHeroVideo.type === 'mp4' ? (
            <video
              ref={videoRef}
              src={parsedHeroVideo.src}
              poster={STUDIO_INFO.heroPoster}
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="auto"
              className="h-full w-full object-cover object-center opacity-78"
            />
          ) : parsedHeroVideo.type === 'youtube' ? (
            <iframe
              src={parsedHeroVideo.bgEmbedUrl}
              title="Creative Cuts by CineVibes Hero Showreel"
              className="h-[115%] w-[115%] -ml-[7.5%] -mt-[7.5%] object-cover opacity-70 pointer-events-none"
              allow="autoplay; fullscreen"
            />
          ) : parsedHeroVideo.type === 'vimeo' ? (
            <iframe
              src={parsedHeroVideo.bgEmbedUrl}
              title="Creative Cuts by CineVibes Hero Showreel"
              className="h-[115%] w-[115%] -ml-[7.5%] -mt-[7.5%] object-cover opacity-70 pointer-events-none"
              allow="autoplay; fullscreen"
            />
          ) : (
            <img
              src={STUDIO_INFO.heroPoster}
              alt="Creative Cuts by CineVibes — Cinematographer on obsidian and gold studio set"
              className="h-full w-full object-cover object-center animate-ken-burns opacity-82"
            />
          )}
        </motion.div>
      </motion.div>

      {/* Layer 2: Signature Fluted Architectural Glass Streaks & Warm Obsidian/Gold Lighting */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 52% 44%, rgba(198,167,107,0.22) 0%, rgba(18,14,10,0.48) 48%, rgba(8,8,8,0.92) 86%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-[2] fluted-glass opacity-75 mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-40 bg-gradient-to-b from-obsidian via-obsidian/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-48 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />

      {/* Layer 3: Upper Editorial Row (Pinterest-inspired left intro + right 2x2 glass service chips) */}
      <motion.div
        style={{ opacity: heroFade }}
        className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:px-12"
      >
        {/* Top-Left: Tagline, Supporting Copy & Split Pill CTA */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: CINEMA_EASE }}
            className="mb-4 inline-flex items-center gap-2.5 rounded-full glass-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-gold"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span>Kunal Bhongale · Aniket Bhondave</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.24, ease: CINEMA_EASE }}
            className="max-w-md text-sm sm:text-base font-light leading-relaxed text-white/85"
          >
            &ldquo;{STUDIO_INFO.heroTagline}&rdquo;
            <span className="mt-2 block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold/90">
              {STUDIO_INFO.heroSupport}
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.34, ease: CINEMA_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3.5"
          >
            <SplitPillButton
              onClick={() => scrollTo('portfolio')}
              variant="gold"
              cursorLabel="WORK"
            >
              Explore Our Work
            </SplitPillButton>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="rounded-full border border-white/25 bg-obsidian/45 px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-gold hover:text-gold"
              data-cursor="TALK"
            >
              Let&apos;s Create Together
            </button>
          </motion.div>
        </div>

        {/* Top-Right: Crisp 2x2 Frosted Glass Discipline Chips (matching reference composition) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.38, ease: CINEMA_EASE }}
          className="lg:col-span-5 lg:col-start-8 flex flex-wrap gap-2.5 lg:justify-end"
        >
          {HERO_SERVICE_PILLS.map((pill, idx) => (
            <motion.button
              key={pill.label}
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + idx * 0.06, ease: CINEMA_EASE }}
              whileHover={{ y: -2, borderColor: 'rgba(198,167,107,0.7)' }}
              onClick={() => handlePillCategory(pill.category)}
              className="group inline-flex items-center justify-center gap-2 rounded-full glass-surface px-4 py-2 text-[11px] font-medium tracking-[0.06em] whitespace-nowrap text-white/90 transition-colors hover:text-gold"
              data-cursor="FILTER"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-125" />
              <span>{pill.label}</span>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Layer 4: Giant Editorial Magazine-Cover Title Slicing Across Center Visual */}
      <div className="relative z-10 mx-auto my-5 sm:my-7 w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 select-none">
        <div className="flex flex-col items-center text-center">
          <div className="w-full overflow-hidden">
            <motion.h1
              style={{ x: titleXLeft }}
              initial={{ y: '108%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 1.0, delay: 0.12, ease: CINEMA_EASE }}
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)] text-[clamp(1.85rem,6.1vw,6.4rem)] whitespace-nowrap"
            >
              CREATIVE CUTS
            </motion.h1>
          </div>

          <div className="mt-1 sm:mt-2 flex w-full items-center justify-center gap-4 overflow-hidden">
            <motion.div
              style={{ x: titleXRight }}
              initial={{ y: '115%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : {}}
              transition={{ duration: 1.0, delay: 0.24, ease: CINEMA_EASE }}
              className="flex items-center justify-center gap-3 sm:gap-6"
            >
              <span className="hidden md:inline-block h-[1px] w-14 lg:w-24 bg-gold/60" />
              <span className="font-serif italic font-medium tracking-[0.12em] text-gold-sheen text-[clamp(1.8rem,4.6vw,4.8rem)] leading-none">
                BY CINEVIBES
              </span>
              <span className="hidden md:inline-block h-[1px] w-14 lg:w-24 bg-gold/60" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Layer 5: Lower Frame Composition (Reference-inspired preview frame + glass studio card + controls) */}
      <motion.div
        style={{ opacity: heroFade }}
        className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 px-5 sm:px-8 md:grid-cols-12 md:items-end lg:px-12"
      >
        {/* Bottom-Left: Mini Showreel Frame Card + Frosted Glass Studio Craft Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.48, ease: CINEMA_EASE }}
          className="md:col-span-7 flex flex-wrap items-stretch gap-3.5"
        >
          {/* Clickable Showreel Preview Thumbnail */}
          <button
            type="button"
            onClick={onOpenShowreel}
            className="group relative h-28 w-40 sm:h-32 sm:w-48 overflow-hidden rounded-xl border border-white/15 bg-charcoal text-left focus:outline-none"
            data-cursor="PLAY"
            aria-label="Play Studio Showreel"
          >
            <img
              src={STUDIO_INFO.showreelPoster}
              alt="CineVibes Showreel Preview"
              className="h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/95 text-obsidian shadow-[0_0_24px_rgba(198,167,107,0.55)] transition-transform duration-300 group-hover:scale-110">
                <Play className="h-4 w-4 fill-obsidian ml-0.5" />
              </span>
            </span>
            <span className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/90">
              <span>Showreel</span>
              <span className="text-gold">2026</span>
            </span>
          </button>

          {/* Frosted Glass Craft Card */}
          <div className="glass-surface-gold flex min-w-[200px] flex-col justify-between rounded-xl px-5 py-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
              <Film className="h-3.5 w-3.5" />
              <span>Studio Standard</span>
            </div>
            <div className="my-1 flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                4K+
              </span>
              <span className="font-serif italic text-lg text-gold">Cinema</span>
            </div>
            <p className="text-[11px] leading-snug text-silver">
              5 Core Disciplines · Bespoke Grading
            </p>
          </div>
        </motion.div>

        {/* Bottom-Right: Audio Toggle & Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.56, ease: CINEMA_EASE }}
          className="md:col-span-5 flex items-center justify-between md:justify-end gap-4"
        >
          {/* Sound Toggle (active for direct MP4 background video, graceful visual indicator for poster mode) */}
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-2.5 rounded-full glass-surface px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-gold/60 hover:text-gold"
            aria-label={muted ? 'Unmute background video' : 'Mute background video'}
            data-cursor="AUDIO"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-silver" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-gold" />
            )}
            <span>{muted ? 'Sound Off' : 'Sound On'}</span>
          </button>

          {/* Animated Scroll Indicator */}
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex items-center gap-3 text-left focus:outline-none"
            data-cursor="SCROLL"
            aria-label="Scroll down to About section"
          >
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.24em] text-silver transition-colors group-hover:text-gold">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian"
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
