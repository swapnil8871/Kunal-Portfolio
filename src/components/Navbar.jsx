import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { BrandMonogram, CINEMA_EASE } from './MotionPrimitives';
import { STUDIO_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-cinema ${
          scrolled ? 'py-3 md:py-4' : 'py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram & Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Creative Cuts by CineVibes — Back to top"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian/55 backdrop-blur-md transition-colors duration-300 group-hover:border-gold/60">
              <BrandMonogram className="h-5 w-5 text-white" />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-xs font-bold tracking-[0.22em] text-white">
                CREATIVE CUTS
              </span>
              <span className="mt-1 font-serif italic text-xs tracking-[0.14em] text-gold">
                by CineVibes
              </span>
            </span>
          </button>

          {/* Signature Floating Translucent Pill Navbar (inspired by reference) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full glass-surface px-1.5 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isActive ? 'text-obsidian' : 'text-white/80 hover:text-gold'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gold shadow-[0_0_20px_rgba(198,167,107,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex lg:hidden h-11 w-11 items-center justify-center rounded-full glass-surface text-white transition-colors hover:border-gold/60 hover:text-gold"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-obsidian/98 px-6 py-7 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <div className="pointer-events-none absolute inset-0 fluted-glass opacity-35" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BrandMonogram className="h-7 w-7 text-white" />
                <span className="font-display text-xs font-bold tracking-[0.22em]">
                  CINEVIBES
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="relative z-10 my-10 flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * idx, duration: 0.5, ease: CINEMA_EASE }}
                  onClick={() => handleNavClick(item.id)}
                  className="group flex items-center justify-between border-b border-white/10 py-3.5 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-gold/80">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-3xl font-bold uppercase tracking-[0.04em] transition-colors ${
                        activeId === item.id ? 'text-gold' : 'text-white group-hover:text-gold'
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-silver transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold" />
                </motion.button>
              ))}
            </nav>

            <div className="relative z-10 flex flex-col gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-col gap-2.5">
                <a
                  href={STUDIO_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Business
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  {STUDIO_INFO.instagrams.map((ig) => (
                    <a
                      key={ig.handle}
                      href={ig.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2.5 text-[11px] font-medium tracking-[0.04em] text-white hover:border-gold hover:text-gold"
                    >
                      <Instagram className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span className="truncate">{ig.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver/70">
                Kunal: 9309081515 · Aniket: 7058853614
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
