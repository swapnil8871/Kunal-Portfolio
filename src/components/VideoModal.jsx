import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  MessageCircle,
  Film,
  Images,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileVideo,
  Info,
} from 'lucide-react';
import { parseVideoSource, formatTimecode, getSourceLabel } from '../utils/videoUtils';
import { STUDIO_INFO } from '../data/portfolioData';
import { CINEMA_EASE } from './MotionPrimitives';

export default function VideoModal({ project, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [iframeReady, setIframeReady] = useState(false);

  const isGallery = project?.mediaType === 'gallery';
  const parsed = project && !isGallery ? parseVideoSource(project.videoUrl) : { type: 'preview' };
  const isPortraitVideo = !isGallery && project?.orientation === 'portrait';

  const normalizedFrames = useMemo(() => {
    if (!project) return [];
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery.map((item, idx) =>
        typeof item === 'string'
          ? { src: item, caption: `Frame 0${idx + 1}`, viewUrl: '' }
          : {
              src: item.src,
              caption: item.caption || `Frame 0${idx + 1}`,
              viewUrl: item.viewUrl || '',
            }
      );
    }
    return [
      {
        src: project.thumbnail || project.fallbackThumbnail || '/images/showreel-poster.jpg',
        caption: project.title,
        viewUrl: '',
      },
    ];
  }, [project]);

  const currentFrame = normalizedFrames[frameIndex] || normalizedFrames[0];

  // Reset modal state on project open, lock body scroll, and support Escape / Arrow navigation
  useEffect(() => {
    if (!project) return;
    setIsPlaying(!isGallery);
    setFrameIndex(0);
    setElapsed(0);
    setIframeReady(false);
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if ((isGallery || parsed.type === 'preview') && normalizedFrames.length > 1) {
        if (e.key === 'ArrowRight') {
          setFrameIndex((prev) => (prev + 1) % normalizedFrames.length);
        } else if (e.key === 'ArrowLeft') {
          setFrameIndex((prev) => (prev - 1 + normalizedFrames.length) % normalizedFrames.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, isGallery, parsed.type, normalizedFrames.length]);

  // Animated storyboard playback ONLY for non-gallery preview projects (e.g. Showreel poster mode)
  useEffect(() => {
    if (!project || isGallery || parsed.type !== 'preview' || !isPlaying) return;
    const timer = setInterval(() => {
      setElapsed((prev) => (prev + 0.25) % 45);
    }, 250);
    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % normalizedFrames.length);
    }, 3600);

    return () => {
      clearInterval(timer);
      clearInterval(frameTimer);
    };
  }, [project, isGallery, parsed.type, isPlaying, normalizedFrames.length]);

  const externalLink = isGallery
    ? currentFrame?.viewUrl || ''
    : parsed.viewUrl || (parsed.type === 'mp4' ? '' : project?.videoUrl || '');

  const whatsappHref = project
    ? `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Hi Creative Cuts by CineVibes! I loved "${project.title}" (${project.category}) and would love to discuss a similar shoot.`
      )}`
    : STUDIO_INFO.whatsappUrl;

  const renderVideoStage = () => {
    if (parsed.type === 'gdrive') {
      return (
        <div className="relative h-full w-full bg-obsidian">
          {!iframeReady && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-obsidian">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold/80">
                Loading HD Cinema Stream
              </span>
            </div>
          )}
          <iframe
            src={parsed.embedUrl}
            title={project.title}
            onLoad={() => setIframeReady(true)}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
      return (
        <iframe
          src={parsed.embedUrl}
          title={project.title}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      );
    }

    if (parsed.type === 'mp4') {
      return (
        <video
          src={parsed.src}
          poster={project.thumbnail}
          controls
          autoPlay
          playsInline
          className="h-full w-full object-contain bg-obsidian"
        />
      );
    }

    // Fallback storyboard reel (used for Showreel when no direct video URL is set yet)
    return (
      <div className="relative h-full w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={`${project.id}-${frameIndex}`}
            src={currentFrame?.src}
            alt={`${project.title} frame ${frameIndex + 1}`}
            initial={{ opacity: 0.25, scale: 1.05 }}
            animate={{ opacity: 1, scale: isPlaying ? 1.0 : 1.02 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.85, ease: CINEMA_EASE }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/45" />
        <div className="pointer-events-none absolute inset-0 fluted-glass opacity-25 mix-blend-overlay" />

        <div className="absolute left-4 top-4 right-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full glass-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
            <Info className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="truncate">Studio Anthology Preview Reel</span>
          </span>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.22em] text-gold">
            TC {formatTimecode(elapsed)}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-5 pb-4 pt-8 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent">
          <div className="flex items-center gap-2">
            {normalizedFrames.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setFrameIndex(idx)}
                aria-label={`View frame ${idx + 1}`}
                className="h-1 flex-1 overflow-hidden bg-white/20"
              >
                <span
                  className={`block h-full transition-all duration-500 ${
                    idx === frameIndex
                      ? 'w-full bg-gold'
                      : idx < frameIndex
                        ? 'w-full bg-gold/55'
                        : 'w-0 bg-gold'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-obsidian hover:bg-gold-light"
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFrameIndex((p) => (p - 1 + normalizedFrames.length) % normalizedFrames.length)
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold"
                aria-label="Previous frame"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFrameIndex((p) => (p + 1) % normalizedFrames.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold"
                aria-label="Next frame"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                Frame 0{frameIndex + 1} / 0{normalizedFrames.length}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
              {project.duration || '2026'}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-obsidian/94 p-3 sm:p-6 lg:p-8 backdrop-blur-2xl"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.42, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex w-full flex-col overflow-hidden border border-white/15 bg-charcoal shadow-[0_32px_100px_rgba(0,0,0,0.9)] max-h-[94vh] ${
              isPortraitVideo ? 'max-w-4xl' : 'max-w-5xl'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  {isGallery ? (
                    <Images className="h-3.5 w-3.5" />
                  ) : (
                    <Film className="h-3.5 w-3.5" />
                  )}
                  {project.category}
                </span>
                <span className="text-white/25">/</span>
                <h3 className="truncate font-display text-base sm:text-xl font-bold uppercase tracking-[0.03em] text-white">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="ml-4 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:bg-gold hover:text-obsidian"
                data-cursor="CLOSE"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* BODY: 3 Tailored Screening Layouts */}
            {isGallery ? (
              /* 1. MODEL SHOOT HIGH-RES LOOKBOOK LIGHTBOX */
              <div className="flex flex-1 flex-col overflow-y-auto">
                <div className="relative flex min-h-[380px] sm:min-h-[480px] lg:h-[58vh] w-full items-center justify-center bg-obsidian px-4 py-4">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${project.id}-photo-${frameIndex}`}
                      src={currentFrame?.src}
                      alt={`${project.title} — ${currentFrame?.caption}`}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: CINEMA_EASE }}
                      className="max-h-full max-w-full object-contain shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
                    />
                  </AnimatePresence>

                  {/* Top Frame Counter & Caption */}
                  <div className="pointer-events-none absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="rounded-full glass-surface px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      {String(frameIndex + 1).padStart(2, '0')} /{' '}
                      {String(normalizedFrames.length).padStart(2, '0')}
                    </span>
                    <span className="rounded-full glass-surface px-3.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white/90">
                      {currentFrame?.caption}
                    </span>
                  </div>

                  {/* Prev / Next Navigation Arrows */}
                  {normalizedFrames.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setFrameIndex(
                            (p) => (p - 1 + normalizedFrames.length) % normalizedFrames.length
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-obsidian"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrameIndex((p) => (p + 1) % normalizedFrames.length)}
                        aria-label="Next photo"
                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-obsidian"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Clickable Thumbnail Filmstrip */}
                {normalizedFrames.length > 1 && (
                  <div className="flex items-center justify-center gap-2.5 overflow-x-auto border-t border-white/10 bg-[#0c0c0c] px-5 py-3">
                    {normalizedFrames.map((frame, idx) => (
                      <button
                        key={frame.caption + idx}
                        type="button"
                        onClick={() => setFrameIndex(idx)}
                        className={`relative h-14 w-12 shrink-0 overflow-hidden border transition-all ${
                          idx === frameIndex
                            ? 'border-gold ring-1 ring-gold scale-105'
                            : 'border-white/15 opacity-55 hover:opacity-100'
                        }`}
                        aria-label={`View ${frame.caption}`}
                      >
                        <img
                          src={frame.src}
                          alt={frame.caption}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Gallery Metadata Footer */}
                <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                  <div className="max-w-2xl">
                    <p className="text-sm leading-relaxed text-silver">{project.description}</p>
                    <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                      <span>
                        <strong className="text-gold font-normal">Collection:</strong>{' '}
                        {project.client}
                      </span>
                      <span>
                        <strong className="text-gold font-normal">Frames:</strong>{' '}
                        {normalizedFrames.length} High-Res Photos
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {externalLink && (
                      <a
                        href={externalLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:border-gold hover:text-gold"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Full Res
                      </a>
                    )}
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold-light"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Book Similar Shoot
                    </a>
                  </div>
                </div>
              </div>
            ) : isPortraitVideo ? (
              /* 2. EDITORIAL PORTRAIT CINEMA SCREENING ROOM (9:16 REELS) */
              <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
                {/* Left Vertical Cinema Screen */}
                <div className="flex items-center justify-center bg-[#050505] p-4 sm:p-6 lg:col-span-7">
                  <div className="relative aspect-[9/16] w-full max-w-[360px] sm:max-w-[390px] max-h-[68vh] lg:max-h-[76vh] overflow-hidden border border-gold/25 bg-obsidian shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
                    {renderVideoStage()}
                  </div>
                </div>

                {/* Right Editorial Credits & Actions Panel */}
                <div className="flex flex-col justify-between border-t border-white/10 p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      <FileVideo className="h-3.5 w-3.5" />
                      {project.category} · Vertical Cinema
                    </span>

                    <h4 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase leading-tight text-white">
                      {project.title}
                    </h4>

                    {project.fileName && (
                      <p className="mt-2 font-mono text-[11px] text-gold/85 break-all">
                        Source: {project.fileName}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-silver">
                      {project.description}
                    </p>

                    <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                      <div className="flex justify-between gap-4">
                        <span className="text-silver/70">Project</span>
                        <span className="text-right text-white">
                          {project.client || 'CineVibes'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-silver/70">Year</span>
                        <span className="text-gold">{project.year || '2026'}</span>
                      </div>
                      {project.fileSize && (
                        <div className="flex justify-between gap-4">
                          <span className="text-silver/70">Master Size</span>
                          <span className="text-white">{project.fileSize}</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4">
                        <span className="text-silver/70">Playback</span>
                        <span className="text-gold">
                          {getSourceLabel(project.videoUrl, project.mediaType)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold-light"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Inquire Similar Film
                    </a>

                    {externalLink && (
                      <a
                        href={externalLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-gold hover:text-gold"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Fullscreen in Google Drive
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* 3. CLASSIC WIDESCREEN 16:9 PLAYER (Showreel / Landscape Films) */
              <>
                <div className="relative aspect-video w-full bg-obsidian overflow-hidden">
                  {renderVideoStage()}
                </div>

                <div className="flex flex-col gap-5 overflow-y-auto border-t border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                  <div className="max-w-2xl">
                    <p className="text-sm leading-relaxed text-silver">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                      <span>
                        <strong className="text-gold font-normal">Client:</strong>{' '}
                        {project.client || 'CineVibes'}
                      </span>
                      <span>
                        <strong className="text-gold font-normal">Year:</strong>{' '}
                        {project.year || '2026'}
                      </span>
                      <span>
                        <strong className="text-gold font-normal">Rig:</strong>{' '}
                        {project.camera || 'Cinema 4K'}
                      </span>
                      <span>
                        <strong className="text-gold font-normal">Source:</strong>{' '}
                        {getSourceLabel(project.videoUrl, project.mediaType)}
                      </span>
                    </div>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold-light"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire Similar
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
