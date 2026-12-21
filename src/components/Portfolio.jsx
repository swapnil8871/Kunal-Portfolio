import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Plus,
  X,
  Film,
  Images,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileVideo,
} from 'lucide-react';
import { PORTFOLIO_CATEGORIES } from '../data/portfolioData';
import { getSourceLabel, parseVideoSource } from '../utils/videoUtils';
import { CINEMA_EASE, MaskReveal, SectionEyebrow } from './MotionPrimitives';

const ALLOWED_CATEGORIES = new Set(
  PORTFOLIO_CATEGORIES.filter((c) => c.id !== 'All').map((c) => c.id.toLowerCase())
);

const INITIAL_ALL_COUNT = 12;

function PortfolioThumbnail({ project }) {
  const [imgSrc, setImgSrc] = useState(
    project.thumbnail || project.fallbackThumbnail || '/images/showreel-poster.jpg'
  );
  const isGallery = project.mediaType === 'gallery';

  return (
    <img
      src={imgSrc}
      alt={`${project.title} — ${project.category}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        const fallback = project.fallbackThumbnail || '/images/showreel-poster.jpg';
        if (imgSrc !== fallback) setImgSrc(fallback);
      }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-cinema group-hover:scale-105 ${
        isGallery ? 'object-top' : 'object-center'
      }`}
    />
  );
}

export default function Portfolio({
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
  onAddProject,
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAllWorks, setShowAllWorks] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [formState, setFormState] = useState({
    title: '',
    category: 'Wedding',
    thumbnail: '',
    videoUrl: '',
    description: '',
    client: '',
    year: String(new Date().getFullYear()),
    fileName: '',
  });

  // Strictly enforce ONLY the 5 core portfolio categories
  const validProjects = useMemo(
    () =>
      projects.filter(
        (item) => item?.category && ALLOWED_CATEGORIES.has(item.category.toLowerCase())
      ),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return validProjects;
    return validProjects.filter(
      (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [validProjects, activeCategory]);

  const visibleProjects =
    activeCategory === 'All' && !showAllWorks
      ? filteredProjects.slice(0, INITIAL_ALL_COUNT)
      : filteredProjects;

  const hasMoreInAll =
    activeCategory === 'All' && filteredProjects.length > INITIAL_ALL_COUNT;

  const stats = useMemo(() => {
    let films = 0;
    let photoFrames = 0;
    for (const item of validProjects) {
      if (item.mediaType === 'gallery') {
        photoFrames += Array.isArray(item.gallery) ? item.gallery.length : 1;
      } else {
        films += 1;
      }
    }
    return { films, photoFrames };
  }, [validProjects]);

  const handleCategoryClick = (catId) => {
    onCategoryChange(catId);
    if (catId !== 'All') {
      setShowAllWorks(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.title.trim()) return;
    setSubmitting(true);
    setFeedback('');

    try {
      const parsedVideo = parseVideoSource(formState.videoUrl);
      const autoThumb =
        formState.thumbnail.trim() ||
        parsedVideo.thumbnailFallback ||
        '/images/showreel-poster.jpg';

      await onAddProject({
        ...formState,
        mediaType: 'video',
        orientation: 'portrait',
        thumbnail: autoThumb,
        fallbackThumbnail: '/images/showreel-poster.jpg',
      });
      setFeedback('Project added to portfolio.');
      setFormState({
        title: '',
        category: 'Wedding',
        thumbnail: '',
        videoUrl: '',
        description: '',
        client: '',
        year: String(new Date().getFullYear()),
        fileName: '',
      });
      setTimeout(() => {
        setShowAddForm(false);
        setFeedback('');
      }, 900);
    } catch {
      setFeedback('Saved locally in session — edit src/data/portfolioData.js to persist.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="portfolio"
      className="relative scroll-mt-16 overflow-hidden bg-charcoal py-24 sm:py-32 lg:py-36"
    >
      <div className="hairline-gold mx-auto mb-20 h-[1px] w-full max-w-[1440px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading & Archive Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow index="03" label="Film & Visual Archive" />
            <h2 className="mt-5 font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-white">
              <MaskReveal>Selected</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="font-serif italic font-normal normal-case tracking-[0.02em] text-gold">
                  Works.
                </span>
              </MaskReveal>
            </h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-silver">
              Wedding · Model Shoot · Marketing · Documentary · Corporate
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-obsidian/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold/95">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {stats.films} Films · {stats.photoFrames} Editorial Frames
              </span>
            </span>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full glass-surface px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:border-gold hover:text-gold"
              data-cursor="ADD"
            >
              {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{showAddForm ? 'Close Panel' : 'Add New Video'}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Easy Video Addition Panel (Supports Google Drive / YouTube / Vimeo / MP4) */}
        <AnimatePresence>
          {showAddForm && (
            <motion.form
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 28 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.45, ease: CINEMA_EASE }}
              onSubmit={handleSubmit}
              className="overflow-hidden border border-gold/30 bg-obsidian/90 p-6 sm:p-8"
            >
              <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-lg uppercase tracking-[0.06em] text-white">
                  Add Film to Portfolio
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                  Supports Google Drive · YouTube · Vimeo · Direct MP4
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Project Title *
                  </span>
                  <input
                    required
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    placeholder="e.g. Royal Varmala Film"
                    className="w-full border border-white/15 bg-charcoal px-3.5 py-2.5 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Category
                  </span>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full border border-white/15 bg-charcoal px-3.5 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
                  >
                    {PORTFOLIO_CATEGORIES.filter((c) => c.id !== 'All').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Video URL (Drive / YouTube / MP4)
                  </span>
                  <input
                    value={formState.videoUrl}
                    onChange={(e) => setFormState({ ...formState, videoUrl: e.target.value })}
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full border border-white/15 bg-charcoal px-3.5 py-2.5 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Thumbnail Image URL
                  </span>
                  <input
                    value={formState.thumbnail}
                    onChange={(e) => setFormState({ ...formState, thumbnail: e.target.value })}
                    placeholder="Optional cover URL"
                    className="w-full border border-white/15 bg-charcoal px-3.5 py-2.5 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none"
                  />
                </label>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <label className="block sm:col-span-9">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Short Description
                  </span>
                  <input
                    value={formState.description}
                    onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                    placeholder="Describe the story, mood, or production style..."
                    className="w-full border border-white/15 bg-charcoal px-3.5 py-2.5 text-sm text-white placeholder:text-silver/40 focus:border-gold focus:outline-none"
                  />
                </label>

                <div className="flex items-end sm:col-span-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold-light disabled:opacity-60"
                  >
                    {submitting ? 'Adding...' : 'Publish Film'}
                  </button>
                </div>
              </div>

              {feedback && (
                <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-gold">
                  <CheckCircle2 className="h-4 w-4" />
                  {feedback}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>

        {/* Animated Sliding Pill Category Filter Bar — Strictly 5 Disciplines + All */}
        <div className="mt-12 mb-12 flex flex-wrap items-center gap-2 border-b border-white/10 pb-6">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === 'All'
                ? validProjects.length
                : validProjects.filter(
                    (p) => p.category.toLowerCase() === cat.id.toLowerCase()
                  ).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className={`relative rounded-full px-4 sm:px-5 py-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-obsidian font-semibold' : 'text-silver hover:text-white'
                }`}
                data-cursor="FILTER"
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gold shadow-[0_0_24px_rgba(198,167,107,0.3)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat.label}</span>
                  <span className={isActive ? 'text-obsidian/70' : 'text-gold/75'}>
                    {String(count).padStart(2, '0')}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial 3-Column Portrait Cinema Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isGallery = project.mediaType === 'gallery';
              const frameCount = Array.isArray(project.gallery) ? project.gallery.length : 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.04, 0.22),
                    ease: CINEMA_EASE,
                  }}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  data-cursor={isGallery ? 'VIEW' : 'PLAY'}
                  className="group relative flex flex-col overflow-hidden border border-white/10 bg-obsidian text-left transition-all duration-500 hover:border-gold/60 hover:shadow-[0_24px_64px_rgba(0,0,0,0.65)] focus:outline-none focus:border-gold"
                >
                  {/* Portrait Cinema / Lookbook Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-graphite">
                    <PortfolioThumbnail project={project} />

                    {/* Atmospheric vignette + subtle fluted sheen on hover */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-obsidian/35 transition-opacity duration-500 group-hover:opacity-85" />
                    <div className="pointer-events-none absolute inset-0 fluted-glass opacity-0 transition-opacity duration-500 group-hover:opacity-40 mix-blend-overlay" />

                    {/* Top Floating Meta Badges */}
                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full glass-surface px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {project.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                        {isGallery ? (
                          <>
                            <Images className="h-3 w-3 text-gold" />
                            <span>{frameCount} Photos</span>
                          </>
                        ) : (
                          <>
                            <Film className="h-3 w-3 text-gold" />
                            <span>HD Reel</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Centered Cinema Play / Gallery Action Emblem */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/65 bg-obsidian/60 text-gold backdrop-blur-md transition-all duration-500 ease-cinema group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian group-hover:shadow-[0_0_40px_rgba(198,167,107,0.55)]">
                        {isGallery ? (
                          <Images className="h-6 w-6" />
                        ) : (
                          <Play className="h-6 w-6 fill-current ml-0.5" />
                        )}
                      </span>
                    </div>

                    {/* Bottom Source Meta Reveal */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <FileVideo className="h-3 w-3 shrink-0 text-gold" />
                        <span className="truncate">
                          {project.fileName || project.camera || 'Cinema 4K'}
                        </span>
                      </span>
                      <span className="shrink-0 text-gold">
                        {getSourceLabel(project.videoUrl, project.mediaType)}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Card Caption */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-gold-light">
                          {project.title}
                        </h3>
                        <span className="font-mono text-[10px] text-gold/80 shrink-0">
                          {project.year || '2026'}
                        </span>
                      </div>

                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-silver line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className="text-silver/75 truncate pr-3">
                        {project.client || 'CineVibes Production'}
                      </span>
                      <span className="text-gold shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                        {isGallery ? 'View Gallery →' : 'Watch Film →'}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Expand / Collapse All Works Toggle when on 'All' tab */}
        {hasMoreInAll && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllWorks((prev) => !prev)}
              className="group inline-flex items-center gap-3 rounded-full border border-gold/50 bg-obsidian/80 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-obsidian hover:shadow-[0_0_32px_rgba(198,167,107,0.3)]"
              data-cursor={showAllWorks ? 'LESS' : 'ALL'}
            >
              <span>
                {showAllWorks
                  ? 'Show Curated Highlights'
                  : `Explore All ${filteredProjects.length} Works (+${filteredProjects.length - INITIAL_ALL_COUNT} More)`}
              </span>
              {showAllWorks ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="border border-white/10 bg-obsidian py-16 text-center">
            <p className="font-serif italic text-2xl text-gold">
              No works in this category yet.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className="mt-4 rounded-full border border-gold px-5 py-2 text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-obsidian"
            >
              Show All Works
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
