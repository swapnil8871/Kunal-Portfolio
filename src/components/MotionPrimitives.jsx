import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const CINEMA_EASE = [0.22, 1, 0.36, 1];

/**
 * Masked line reveal — triggers on the outer un-transformed wrapper so
 * IntersectionObserver ALWAYS fires reliably across every viewport height.
 */
export function MaskReveal({ children, delay = 0, duration = 0.78, className = '' }) {
  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: '100%', opacity: 0.01 },
          visible: {
            y: '0%',
            opacity: 1,
            transition: { duration, delay, ease: CINEMA_EASE },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Split Pill + Detached Circular Arrow CTA (signature inspired by the Pinterest reference).
 */
export function SplitPillButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'gold',
  size = 'md',
  className = '',
  cursorLabel = 'OPEN',
}) {
  const isGold = variant === 'gold';
  const pillClasses = isGold
    ? 'bg-gold text-obsidian hover:bg-gold-light border border-gold'
    : 'glass-surface text-white hover:border-gold/60 hover:text-gold';

  const circleClasses = isGold
    ? 'bg-white text-obsidian group-hover:bg-gold-light group-hover:rotate-45'
    : 'bg-gold text-obsidian group-hover:bg-white group-hover:rotate-45';

  const sizePill = size === 'sm' ? 'px-5 py-2.5 text-[11px]' : 'px-6 py-3.5 text-xs';
  const sizeCircle = size === 'sm' ? 'h-9 w-9' : 'h-12 w-12';

  const inner = (
    <>
      <span
        className={`inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-[0.18em] transition-all duration-500 ease-cinema ${pillClasses} ${sizePill}`}
      >
        {children}
      </span>
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-cinema ${circleClasses} ${sizeCircle}`}
        aria-hidden="true"
      >
        <ArrowUpRight className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={1.8} />
      </span>
    </>
  );

  const wrapperClass = `group inline-flex items-center gap-2 focus:outline-none ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.3, ease: CINEMA_EASE }}
        className={wrapperClass}
        data-cursor={cursorLabel}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: CINEMA_EASE }}
      className={wrapperClass}
      data-cursor={cursorLabel}
    >
      {inner}
    </motion.button>
  );
}

/**
 * Editorial section eyebrow with film-timecode dot.
 */
export function SectionEyebrow({ index, label, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: CINEMA_EASE }}
      className={`inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-gold ${className}`}
    >
      {index && <span className="text-silver/70">[{index}]</span>}
      <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(198,167,107,0.85)]" />
      <span>{label}</span>
    </motion.div>
  );
}

/**
 * Geometric interlocking aperture brand monogram (inspired by clean agency marks).
 */
export function BrandMonogram({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 10L16 20L5 30"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M35 10L24 20L35 30"
        stroke="#C6A76B"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M14 9L20 15L26 9"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M14 31L20 25L26 31"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <circle cx="20" cy="20" r="2.2" fill="#C6A76B" />
    </svg>
  );
}
