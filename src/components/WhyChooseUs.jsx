import React from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../data/portfolioData';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-36"
    >
      <div className="hairline-gold mx-auto mb-20 h-[1px] w-full max-w-[1440px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Heading Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow index="05" label="The Difference" />
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[4rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              <MaskReveal>Why</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                  CineVibes?
                </span>
              </MaskReveal>
            </h2>
            <p className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-silver">
              Cinema is built in the quiet decisions — lens choice, shadow ratio, pacing, and the
              single frame where emotion clicks into memory.
            </p>

            {/* Subtle Glass Metric Highlight echoing reference card */}
            <div className="mt-10 glass-surface-gold inline-flex flex-col rounded-xl px-6 py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                End-To-End Craft
              </span>
              <span className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
                06 Pillars
              </span>
              <span className="mt-1 text-xs text-silver">
                From treatment &amp; shoot to cinema grade.
              </span>
            </div>
          </div>

          {/* Right Editorial Numbered List */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: CINEMA_EASE }}
                className="group relative flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-8 transition-colors duration-300"
              >
                <div className="flex items-baseline gap-5 sm:gap-7">
                  <span className="font-mono text-xs tracking-[0.24em] text-gold/80 transition-colors group-hover:text-gold">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.01em] text-white transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-gold-light">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-silver">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <span
                  className="hidden sm:block h-2 w-2 shrink-0 rounded-full border border-gold/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-gold group-hover:shadow-[0_0_14px_rgba(198,167,107,0.9)]"
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
