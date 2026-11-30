import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Captions,
  Maximize2,
  Scissors,
  Volume2,
} from 'lucide-react';
import { PortfolioContent, ShortFormHighlight, VideoProject } from '../data/portfolioData';
import { buildYoutubeEmbedUrl, buildYoutubeThumbnailUrl } from '../utils/portfolioUtils';

interface VideoThumbnailPlayerProps {
  project: VideoProject;
  aspectClassName: string;
}

function VideoThumbnailPlayer({ project, aspectClassName }: VideoThumbnailPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbStage, setThumbStage] = useState<'local' | 'yt' | 'fallback'>('local');

  const resolvedThumbSrc =
    thumbStage === 'local'
      ? project.thumbnailSrc
      : buildYoutubeThumbnailUrl(project.youtubeId, 'hqdefault');

  const isVertical = project.aspectRatio === '9:16';

  return (
    <div
      className={`relative w-full ${aspectClassName} rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#2b302c]`}
    >
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${project.title} inline`}
          className="group relative w-full h-full block text-left cursor-pointer overflow-hidden focus:outline-none"
        >
          {thumbStage !== 'fallback' ? (
            <>
              {isVertical && (
                <img
                  src={resolvedThumbSrc}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 z-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                />
              )}
              <img
                src={resolvedThumbSrc}
                alt={`Thumbnail preview for ${project.title}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setThumbStage((prev) => (prev === 'local' ? 'yt' : 'fallback'))
                }
                className={`relative z-10 h-full w-full object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVertical
                    ? 'object-contain'
                    : 'object-cover group-hover:scale-[1.02]'
                }`}
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#2b302c] p-6 text-center">
              <span className="font-display text-lg font-bold text-[#fbfbfb]">
                {project.title}
              </span>
              <span className="text-xs text-[#b9cbd9] mt-1">{project.channelName}</span>
            </div>
          )}

          {/* A light veil keeps the thumbnail legible while preserving its artwork. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-black/5 transition-colors duration-200 group-hover:bg-black/10"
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

function HighlightIcon({ type }: { type: ShortFormHighlight['icon'] }) {
  if (type === 'scissors') {
    return <Scissors className="w-4 h-4 text-[#f3e5dc]" aria-hidden="true" />;
  }
  if (type === 'captions') {
    return <Captions className="w-4 h-4 text-[#f3e5dc]" aria-hidden="true" />;
  }
  return <Volume2 className="w-4 h-4 text-[#f3e5dc]" aria-hidden="true" />;
}

interface ShortFormSectionProps {
  content: PortfolioContent;
  project: VideoProject;
  onOpenCinema: (project: VideoProject) => void;
}

export function ShortFormSection({ content, project, onOpenCinema }: ShortFormSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { shortFormBreakdown } = content;

  return (
    <section
      id="short"
      aria-labelledby="short-heading"
      className="py-16 sm:py-20 lg:py-[104px] border-t border-[rgba(185,203,217,0.18)]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto"
      >
        {/* Section Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-11">
          <div>
            <p className="text-[13px] sm:text-[14px] font-medium text-[#a7b9cd] mb-2">
              <span className="text-[#f3e5dc] font-semibold tracking-wide">
                {project.formatBadge}
              </span>
              <span aria-hidden="true" className="mx-2 text-[#a7b9cd]">
                ·
              </span>
              <span className="text-[#d4dae8]">{project.channelName}</span>
            </p>
            <h2
              id="short-heading"
              className="font-display text-[clamp(38px,5.2vw,80px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#fbfbfb] text-balance"
            >
              {project.sectionHeading.endsWith('.') ? (
                <>
                  {project.sectionHeading.slice(0, -1)}
                  <span className="text-[#f3e5dc]">.</span>
                </>
              ) : (
                project.sectionHeading
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCinema(project)}
              aria-label={shortFormBreakdown.cinemaViewLabel}
              title={shortFormBreakdown.cinemaViewLabel}
              className="inline-grid h-11 w-11 place-items-center rounded-full border border-[rgba(185,203,217,0.28)] bg-[#37403b] text-[#fbfbfb] transition-all duration-200 hover:border-[#f3e5dc] hover:bg-[#456c7b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3e5dc] shrink-0 cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dedicated 9:16 Vertical Showcase + Human Editorial Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)] gap-7 lg:gap-10 items-center">
          {/* Left Column: Authentic 9:16 Vertical Studio Frame */}
          <figure className="m-0 bg-[#37403b] border border-[rgba(185,203,217,0.28)] hover:border-[#f3e5dc] p-2.5 sm:p-3 rounded-[20px] sm:rounded-[24px] transition-all duration-200 flex flex-col justify-between max-w-[350px] w-full mx-auto lg:mx-0 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
            <VideoThumbnailPlayer project={project} aspectClassName="aspect-[9/16]" />

            <figcaption className="flex items-center pt-3.5 pb-1 px-1.5 text-[14px]">
              <div className="flex items-center gap-2 min-w-0 truncate">
                <span className="font-semibold text-[#fbfbfb] truncate">{project.title}</span>
                <span aria-hidden="true" className="text-[#a7b9cd]">
                  ·
                </span>
                <a
                  href={project.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b9cbd9] hover:text-[#fbfbfb] underline-offset-4 hover:underline transition-colors duration-150 truncate"
                >
                  @frankmiind
                </a>
              </div>
            </figcaption>
          </figure>

          {/* Right Column: Clean, Human-Authored Short-Form Card */}
          <div className="bg-[#37403b] border border-[rgba(185,203,217,0.28)] rounded-[20px] sm:rounded-[24px] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[9px] bg-[#37403b] border border-[rgba(185,203,217,0.16)] text-[12px] font-semibold text-[#fbfbfb] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f3e5dc]" aria-hidden="true" />
                <span>{shortFormBreakdown.eyebrow}</span>
              </span>

              <h3 className="font-display text-[clamp(24px,2.7vw,36px)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#fbfbfb] mb-3 text-balance">
                {shortFormBreakdown.headline.endsWith('.') ? (
                  <>
                    {shortFormBreakdown.headline.slice(0, -1)}
                    <span className="text-[#f3e5dc]">.</span>
                  </>
                ) : (
                  shortFormBreakdown.headline
                )}
              </h3>

              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#b9cbd9] max-w-[56ch] mb-7">
                {shortFormBreakdown.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {shortFormBreakdown.highlights.map((item) => (
                  <div
                    key={item.index}
                    className="bg-[#2b302c]/80 border border-[rgba(185,203,217,0.16)] hover:border-[#f3e5dc]/60 rounded-[16px] p-4 sm:p-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-8 h-8 rounded-[10px] bg-[#37403b] border border-[rgba(185,203,217,0.16)] grid place-items-center">
                        <HighlightIcon type={item.icon} />
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-[#f3e5dc]">
                        {item.index}
                      </span>
                    </div>
                    <h4 className="font-display text-[16px] font-bold text-[#fbfbfb] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-[13px] sm:text-[14px] leading-[1.5] text-[#b9cbd9]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface LongFormCardProps {
  project: VideoProject;
  cinemaViewLabel: string;
  onOpenCinema: (project: VideoProject) => void;
}

function LongFormVideoCard({
  project,
  cinemaViewLabel,
  onOpenCinema,
}: LongFormCardProps) {
  return (
    <figure className="m-0 bg-[#37403b] border border-[rgba(185,203,217,0.28)] hover:border-[#f3e5dc] p-2.5 sm:p-3.5 rounded-[18px] sm:rounded-[22px] transition-all duration-200 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.25)]">
      {/* Top Card Header with Creator Info & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 px-1">
        <div className="min-w-0">
          <p className="text-[13px] sm:text-[14px] font-medium text-[#b9cbd9] truncate flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#f3e5dc] shrink-0" aria-hidden="true" />
            <span className="text-[#fbfbfb] font-semibold">{project.channelName}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenCinema(project)}
          aria-label={cinemaViewLabel}
          title={cinemaViewLabel}
          className="inline-grid h-10 w-10 place-items-center rounded-full border border-[rgba(185,203,217,0.28)] bg-[#2b302c] text-[#fbfbfb] transition-all duration-200 hover:border-[#f3e5dc] hover:bg-[#456c7b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3e5dc] shrink-0 cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* 16:9 Interactive High-Res Thumbnail Preview -> Embedded Player */}
      <VideoThumbnailPlayer project={project} aspectClassName="aspect-video" />

      {/* Bottom Caption */}
      <figcaption className="pt-3.5 pb-1 px-1 text-[14px] sm:text-[15px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <span className="font-semibold text-[#fbfbfb] truncate">{project.title}</span>
          <span aria-hidden="true" className="text-[#a7b9cd]">
            ·
          </span>
          <a
            href={project.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b9cbd9] hover:text-[#fbfbfb] underline-offset-4 hover:underline transition-colors duration-150 shrink-0"
          >
            {project.channelName}
          </a>
        </div>
      </figcaption>
    </figure>
  );
}

interface LongFormSectionProps {
  content: PortfolioContent;
  projects: VideoProject[];
  onOpenCinema: (project: VideoProject) => void;
}

export function LongFormSection({ content, projects, onOpenCinema }: LongFormSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { longFormUI } = content;

  return (
    <section
      id="long"
      aria-labelledby="long-heading"
      className="py-16 sm:py-20 lg:py-[104px] border-t border-[rgba(185,203,217,0.18)]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto"
      >
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-11">
          <div>
            <p className="text-[13px] sm:text-[14px] font-medium text-[#a7b9cd] mb-2">
              <span className="text-[#f3e5dc] font-semibold tracking-wide">
                {longFormUI.eyebrow}
              </span>
              <span aria-hidden="true" className="mx-2 text-[#a7b9cd]">
                ·
              </span>
              <span className="text-[#d4dae8]">
                {projects.map((p) => p.channelName).join(' & ')}
              </span>
            </p>
            <h2
              id="long-heading"
              className="font-display text-[clamp(38px,5.2vw,80px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#fbfbfb] text-balance"
            >
              {longFormUI.heading.endsWith('.') ? (
                <>
                  {longFormUI.heading.slice(0, -1)}
                  <span className="text-[#f3e5dc]">.</span>
                </>
              ) : (
                longFormUI.heading
              )}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {projects.map((project) => (
            <LongFormVideoCard
              key={project.id}
              project={project}
              cinemaViewLabel={longFormUI.cinemaViewLabel}
              onOpenCinema={onOpenCinema}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
