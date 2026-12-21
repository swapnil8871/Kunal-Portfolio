import React from 'react';
import { Instagram, MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { BrandMonogram } from './MotionPrimitives';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] pt-20 pb-10">
      <div className="pointer-events-none absolute inset-0 fluted-glass-subtle opacity-20" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 pb-16 border-b border-white/10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMonogram className="h-8 w-8 text-white" />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
                  {STUDIO_INFO.fullBrand}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-serif italic text-xl sm:text-2xl text-gold leading-snug">
              &ldquo;{STUDIO_INFO.footerTagline}&rdquo;
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-silver">
              Luxury wedding films, editorial model shoots, high-impact marketing reels, documentary
              stories, and corporate brand films.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold mb-5">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-silver transition-colors hover:text-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold mb-5">
              Connect Direct
            </p>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+919309081515"
                className="flex items-center gap-3 text-white/85 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Kunal Bhongale — 9309081515</span>
              </a>
              <a
                href="tel:+917058853614"
                className="flex items-center gap-3 text-white/85 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Aniket Bhondave — 7058853614</span>
              </a>
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-white/85 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                <span>WhatsApp Business — {STUDIO_INFO.whatsappNumber}</span>
              </a>
              {STUDIO_INFO.instagrams.map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-white/85 transition-colors hover:text-gold"
                >
                  <Instagram className="h-4 w-4 text-gold" />
                  <span>{ig.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver/70">
            © {year} {STUDIO_INFO.fullBrand}. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-light"
            aria-label="Scroll back to top"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
