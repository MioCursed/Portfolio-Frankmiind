import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PortfolioContent, VideoProject } from '../data/portfolioData';
import { EASE_OUT_QUINT, SECTION_REVEAL, VIEWPORT_ONCE } from '../utils/motionConfig';
import { buildYoutubeEmbedUrl, buildYoutubeThumbnailUrl } from '../utils/portfolioUtils';

interface VideoThumbnailPlayerProps {
  project: VideoProject;
  aspectClassName: string;
}

function VideoThumbnailPlayer({ project, aspectClassName }: VideoThumbnailPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbStage, setThumbStage] = useState<'local' | 'yt' | 'fallback'>('local');

  const isVertical = project.aspectRatio === '9:16';

  const resolvedThumbSrc =
    thumbStage === 'local'
      ? project.thumbnailSrc
      : buildYoutubeThumbnailUrl(
          project.youtubeId,
          isVertical ? 'oar2' : 'maxresdefault'
        );

  return (
    <div
      className={`relative w-full ${aspectClassName} rounded-[12px] sm:rounded-[14px] overflow-hidden bg-chrome`}
    >
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${project.title} inline`}
          className="group relative w-full h-full block text-left cursor-pointer overflow-hidden transition-transform duration-150 ease-out active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {thumbStage !== 'fallback' ? (
            <img
              src={resolvedThumbSrc}
              width={isVertical ? 1080 : 1280}
              height={isVertical ? 1920 : 720}
              alt={`Thumbnail preview for ${project.title}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() =>
                setThumbStage((prev) => (prev === 'local' ? 'yt' : 'fallback'))
              }
              className="relative z-10 h-full w-full object-cover object-center will-change-transform transition-transform duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-chrome p-6 text-center">
              <span className="font-display text-lg font-bold text-ink-display">
                {project.title}
              </span>
              <span className="text-xs text-ink-muted mt-1">{project.channelName}</span>
            </div>
          )}

          {/* A light veil keeps the thumbnail legible while preserving its artwork. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-canvas-deep/5 transition-colors duration-200 group-hover:bg-canvas-deep/15"
          />
        </button>
      ) : (
        <iframe
          src={buildYoutubeEmbedUrl(project.youtubeId, true, project.startSeconds)}
          title={`${project.formatBadge} — ${project.title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="relative z-10 w-full h-full border-0"
        />
      )}
    </div>
  );
}

function SectionHeading({ id, text }: { id: string; text: string }) {
  return (
    <h2
      id={id}
      className="font-display text-[clamp(38px,5.2vw,80px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-display text-balance"
    >
      {text.endsWith('.') ? (
        <>
          {text.slice(0, -1)}
          <span className="text-accent">.</span>
        </>
      ) : (
        text
      )}
    </h2>
  );
}

interface ShortFormSectionProps {
  content: PortfolioContent;
  projects: VideoProject[];
}

export function ShortFormSection({ content, projects }: ShortFormSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="short"
      aria-labelledby="short-heading"
      className="py-16 sm:py-20 lg:py-[104px] bg-canvas border-t border-line-subtle"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={SECTION_REVEAL}
        className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto"
      >
        <div className="mb-8 sm:mb-11">
          <SectionHeading id="short-heading" text={content.shortFormUI.heading} />
        </div>

        {/* Vertical players sit side by side so more Shorts can be added later. */}
        <div className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7">
          {projects.map((project, index) => (
            <motion.figure
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.3, delay: index * 0.05, ease: EASE_OUT_QUINT }}
              className="m-0 bg-surface border border-line hover:border-line-interactive p-2.5 sm:p-3 rounded-[20px] sm:rounded-[24px] transition-[border-color,transform] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 flex flex-col max-w-[350px] w-full mx-auto min-[520px]:mx-0 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
            >
              <VideoThumbnailPlayer project={project} aspectClassName="aspect-[9/16]" />

              <figcaption className="flex items-center pt-3.5 pb-1 px-1.5 text-[14px]">
                <div className="flex items-center gap-2 min-w-0 truncate">
                  <span className="font-semibold text-ink truncate">{project.title}</span>
                  <span aria-hidden="true" className="text-ink-muted">
                    ·
                  </span>
                  <a
                    href={project.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-accent active:text-accent-active underline-offset-4 hover:underline transition-colors duration-150 truncate"
                  >
                    {project.channelName}
                  </a>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

interface LongFormCardProps {
  project: VideoProject;
  index: number;
  prefersReducedMotion: boolean | null;
}

function LongFormVideoCard({ project, index, prefersReducedMotion }: LongFormCardProps) {
  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.3, delay: index * 0.05, ease: EASE_OUT_QUINT }}
      className="m-0 bg-surface border border-line hover:border-line-interactive p-2 sm:p-2.5 rounded-[18px] sm:rounded-[22px] transition-[border-color,transform] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
    >
      {/* 16:9 Interactive Full HD Thumbnail Preview -> Embedded Player */}
      <VideoThumbnailPlayer project={project} aspectClassName="aspect-video" />

      {/* Bottom Caption: Video Title followed by Creator Username */}
      <figcaption className="pt-3.5 pb-1.5 px-1.5 text-[14px] sm:text-[15px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <span className="font-semibold text-ink truncate">{project.title}</span>
          <span aria-hidden="true" className="text-ink-muted">
            ·
          </span>
          <a
            href={project.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-muted hover:text-accent active:text-accent-active underline-offset-4 hover:underline transition-colors duration-150 shrink-0"
          >
            {project.channelName}
          </a>
        </div>
      </figcaption>
    </motion.figure>
  );
}

interface LongFormSectionProps {
  content: PortfolioContent;
  projects: VideoProject[];
}

export function LongFormSection({ content, projects }: LongFormSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { longFormUI } = content;

  return (
    <section
      id="long"
      aria-labelledby="long-heading"
      className="py-16 sm:py-20 lg:py-[104px] bg-canvas-alt border-t border-line-subtle"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={SECTION_REVEAL}
        className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto"
      >
        {/* Section Header */}
        <div className="mb-8 sm:mb-11">
          <SectionHeading id="long-heading" text={longFormUI.heading} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {projects.map((project, index) => (
            <LongFormVideoCard
              key={project.id}
              project={project}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
