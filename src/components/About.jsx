import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, ArrowUpRight, Aperture } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lensY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const marqueeOffset = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative scroll-mt-16 overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle ambient light & fluted architectural stripe */}
      <div className="pointer-events-none absolute inset-0 fluted-glass-subtle opacity-45" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #C6A76B 0%, transparent 70%)' }}
      />

      {/* Thin golden editorial divider */}
      <div className="hairline-gold mx-auto mb-20 h-[1px] w-full max-w-[1440px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Story Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <SectionEyebrow index="01" label="About The Studio" />

            <h2 className="mt-6 font-display text-3xl sm:text-5xl lg:text-[3.6rem] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-white">
              <MaskReveal>The Art of</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                  Visual Storytelling.
                </span>
              </MaskReveal>
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.18, ease: CINEMA_EASE }}
              className="mt-8 space-y-5 text-sm sm:text-base leading-relaxed text-silver"
            >
              <p className="text-white/90 text-base sm:text-lg font-light">
                At CineVibes, we believe every story deserves to be experienced, not just watched.
                We combine creativity, cinematography and professional post-production to create
                visuals that leave a lasting impression.
              </p>
              <p>
                Our mission is to transform ordinary moments into extraordinary cinematic
                experiences. From intimate wedding vows and bold commercial campaigns to fashion
                motion portraits and corporate brand films, every cut is shaped with deliberate
                rhythm, sculpted light, and signature colour grading.
              </p>
            </motion.div>

            {/* Key Ethos Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.28, ease: CINEMA_EASE }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8"
            >
              {[
                { value: '4K+', label: 'Master Delivery' },
                { value: '05', label: 'Film Disciplines' },
                { value: '100%', label: 'Bespoke Craft' },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-gold/90">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Cinematic Lens / Studio Composition with Scroll Parallax */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(12% 0% 12% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.0, ease: CINEMA_EASE }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/10 bg-obsidian"
              data-cursor="CRAFT"
            >
              <motion.img
                style={{ y: lensY }}
                src="/images/about-camera.jpg"
                alt="Cinema camera prime lens inside Creative Cuts by CineVibes studio"
                loading="lazy"
                className="h-[116%] w-full -mt-[8%] object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/80 via-transparent to-gold/10" />
              <div className="pointer-events-none absolute inset-0 fluted-glass opacity-35 mix-blend-overlay" />

              {/* Viewfinder corner crop marks */}
              <span className="absolute left-5 top-5 h-5 w-5 border-l border-t border-gold/70" />
              <span className="absolute right-5 top-5 h-5 w-5 border-r border-t border-gold/70" />
              <span className="absolute bottom-5 left-5 h-5 w-5 border-b border-l border-gold/70" />
              <span className="absolute bottom-5 right-5 h-5 w-5 border-b border-r border-gold/70" />

              <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    <Aperture className="h-3.5 w-3.5" />
                    Frame Philosophy
                  </span>
                  <p className="mt-1 font-serif italic text-xl sm:text-2xl text-white">
                    &ldquo;{STUDIO_INFO.tagline}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll-linked kinetic studio marquee divider */}
        <div className="my-20 sm:my-24 overflow-hidden border-y border-white/10 py-5">
          <motion.div
            style={{ x: marqueeOffset }}
            className="flex whitespace-nowrap gap-10 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[0.08em] text-white/15"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-10">
                <span>Creative Cuts</span>
                <span className="font-serif italic font-normal text-gold/45">by CineVibes</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold/45" />
              </span>
            ))}
          </motion.div>
        </div>

        {/* Creative Directors / Founders */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <SectionEyebrow label="The Creative Duo" />
            <h3 className="mt-4 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.02em] text-white">
              Behind The{' '}
              <span className="font-serif italic font-normal normal-case text-gold">Lens</span>
            </h3>
          </div>
          <p className="max-w-md text-sm text-silver">
            Direct creative collaboration from initial concept and shooting script to the final
            graded frame — zero handoffs, pure directorial focus.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {STUDIO_INFO.team.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: idx * 0.14, ease: CINEMA_EASE }}
              className="group relative grid grid-cols-1 overflow-hidden border border-white/10 bg-obsidian sm:grid-cols-12"
            >
              <div className="relative aspect-[4/5] sm:aspect-auto sm:col-span-5 overflow-hidden bg-graphite">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-cinema group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-obsidian/55" />
                <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.22em] text-gold bg-obsidian/70 px-2.5 py-1 border border-gold/25">
                  0{idx + 1}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 sm:col-span-7">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    {member.role}
                  </span>
                  <h4 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] text-white">
                    {member.name}
                  </h4>
                  <p className="mt-4 text-sm leading-relaxed text-silver">{member.bio}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <a
                    href={member.telHref}
                    className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] text-white transition-colors hover:text-gold"
                    data-cursor="CALL"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    <span>+91 {member.phone}</span>
                  </a>
                  <a
                    href={member.telHref}
                    aria-label={`Call ${member.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-obsidian"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
