import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

export default function Services({ onSelectCategory }) {
  const handleExplore = (category) => {
    if (onSelectCategory) onSelectCategory(category);
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-16 overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute left-[-10%] top-1/3 h-[560px] w-[560px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #C6A76B 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14 sm:mb-20">
          <div>
            <SectionEyebrow index="02" label="Capabilities & Craft" />
            <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.8rem] font-bold uppercase leading-[0.96] tracking-[-0.025em] text-white">
              <MaskReveal>Our Signature</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                  Services.
                </span>
              </MaskReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-silver">
            End-to-end creative direction, luxury cinematography, and post-production crafted for
            brands, artists, celebrations, and visionary storytellers.
          </p>
        </div>

        {/* 5 Editorial Services Grid (Balanced 3 + 2 Bento Layout on Desktop) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: (idx % 3) * 0.1, ease: CINEMA_EASE }}
              onClick={() => handleExplore(service.category)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleExplore(service.category);
                }
              }}
              data-cursor="VIEW"
              className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-white/10 bg-charcoal p-6 sm:p-7 text-left transition-colors duration-500 hover:border-gold/55 focus:outline-none focus:border-gold ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              } ${idx === 4 ? 'sm:col-span-2 lg:col-span-3' : ''}`}
            >
              {/* Atmospheric Background Imagery with Fluted Sheen on Hover */}
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-35 grayscale-[25%] transition-all duration-700 ease-cinema group-hover:scale-110 group-hover:opacity-60 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/45 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-0 fluted-glass opacity-0 transition-opacity duration-500 group-hover:opacity-55 mix-blend-overlay" />
              </div>

              {/* Top Row: Index + Action Arrow */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.26em] text-gold">
                  {service.id}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/55 text-white backdrop-blur-md transition-all duration-500 ease-cinema group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 mt-16">
                <div className="mb-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-obsidian/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm transition-colors group-hover:border-gold/40 group-hover:text-gold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-gold-light">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-silver transition-colors duration-300 group-hover:text-white/90">
                  {service.description}
                </p>

                <div className="mt-6 h-[1px] w-full bg-white/10 overflow-hidden">
                  <div className="h-full w-0 bg-gold transition-all duration-700 ease-cinema group-hover:w-full" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
