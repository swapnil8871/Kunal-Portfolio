import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Instagram, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO, SERVICES } from '../data/portfolioData';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'WEDDING FILMS',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', msg: '', whatsappUrl: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', msg: '', whatsappUrl: '' });

    const fallbackText = encodeURIComponent(
      `Hello Creative Cuts by CineVibes!\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nProject Details: ${form.message}`
    );
    const fallbackUrl = `${STUDIO_INFO.whatsappUrl}?text=${fallbackText}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setStatus({
        state: 'success',
        msg: data.message || 'Thank you! Your inquiry has been received by CineVibes.',
        whatsappUrl: data.whatsappUrl || fallbackUrl,
      });
      setForm({ name: '', phone: '', service: 'WEDDING FILMS', message: '' });
    } catch {
      // Graceful fallback when running frontend-only preview
      setStatus({
        state: 'success',
        msg: 'Inquiry prepared! Tap below to send directly to our WhatsApp Business desk.',
        whatsappUrl: fallbackUrl,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 fluted-glass-subtle opacity-30" />
      <div
        className="pointer-events-none absolute bottom-[-10%] left-1/2 h-[540px] w-[720px] -translate-x-1/2 rounded-full opacity-18 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #C6A76B 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Channels */}
          <div className="lg:col-span-6">
            <SectionEyebrow index="06" label="Start A Project" />

            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white">
              <MaskReveal>Let&apos;s Create</MaskReveal>
              <MaskReveal delay={0.08}>Something</MaskReveal>
              <MaskReveal delay={0.16}>
                <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                  Extraordinary.
                </span>
              </MaskReveal>
            </h2>

            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-silver">
              Have a story to tell, a brand to showcase or a special moment to capture? Let&apos;s
              turn your vision into a cinematic experience.
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STUDIO_INFO.team.map((member) => (
                <a
                  key={member.name}
                  href={member.telHref}
                  className="group glass-surface flex flex-col justify-between rounded-xl p-5 transition-all duration-300 hover:border-gold/60"
                  data-cursor="CALL"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      Direct Call
                    </span>
                    <Phone className="h-4 w-4 text-gold transition-transform group-hover:scale-110" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-mono text-lg text-gold-light">{member.phone}</p>
                  </div>
                </a>
              ))}

              {/* Instagram Accounts */}
              {STUDIO_INFO.instagrams.map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-surface flex flex-col justify-between rounded-xl p-5 transition-all duration-300 hover:border-gold/60"
                  data-cursor="FOLLOW"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                      Instagram
                    </span>
                    <Instagram className="h-4 w-4 text-gold transition-transform group-hover:scale-110" />
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-base font-medium text-white group-hover:text-gold-light">
                        {ig.handle}
                      </p>
                      <span className="text-[11px] text-silver">{ig.subtitle}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-silver transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                  </div>
                </a>
              ))}

              {/* WhatsApp Business Card (Full Width Accent) */}
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group sm:col-span-2 flex flex-col justify-between rounded-xl border border-gold/45 bg-gold/10 p-5 transition-all duration-300 hover:bg-gold hover:text-obsidian"
                data-cursor="CHAT"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold group-hover:text-obsidian">
                    WhatsApp Business
                  </span>
                  <MessageCircle className="h-4 w-4 text-gold group-hover:text-obsidian" />
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-lg font-medium text-white group-hover:text-obsidian">
                      {STUDIO_INFO.whatsappNumber}
                    </p>
                    <span className="text-[11px] text-silver group-hover:text-obsidian/80">
                      Instant Project Chat &amp; Shoot Bookings
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-gold group-hover:text-obsidian" />
                </div>
              </a>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: CINEMA_EASE }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-surface rounded-2xl p-6 sm:p-9 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
            >
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.03em] text-white">
                  Book A Shoot
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  24h Response
                </span>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                      Your Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="w-full border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                    Service Required
                  </span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full border-b border-white/20 bg-charcoal px-2 py-3 text-sm text-white focus:border-gold focus:outline-none transition-colors"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                    Project Story / Message *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your event date, brand vision, shoot location, or creative references..."
                    className="w-full resize-none border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none transition-colors"
                  />
                </label>

                <div className="pt-3 flex flex-col sm:flex-row gap-3.5">
                  <button
                    type="submit"
                    disabled={status.state === 'sending'}
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-all duration-300 hover:bg-gold-light disabled:opacity-60"
                    data-cursor="SEND"
                  >
                    <Send className="h-4 w-4" />
                    <span>{status.state === 'sending' ? 'Sending...' : 'Send Inquiry'}</span>
                  </button>

                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-gold hover:text-gold"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" />
                    WhatsApp
                  </a>
                </div>

                {status.state === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex flex-col gap-3 rounded-xl border border-gold/35 bg-gold/10 p-4"
                  >
                    <p className="inline-flex items-center gap-2 text-xs text-gold-light">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{status.msg}</span>
                    </p>
                    {status.whatsappUrl && (
                      <a
                        href={status.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Continue on WhatsApp
                      </a>
                    )}
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
