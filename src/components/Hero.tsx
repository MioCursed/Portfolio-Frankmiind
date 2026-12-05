import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioContent, VideoProject } from '../data/portfolioData';
import { EASE_OUT_QUINT } from '../utils/motionConfig';
import { buildYoutubeThumbnailUrl } from '../utils/portfolioUtils';

interface HeroProps {
  content: PortfolioContent;
  featuredProject: VideoProject;
  onOpenCinema: (project: VideoProject) => void;
}

export function Hero({ content, featuredProject, onOpenCinema }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [thumbStage, setThumbStage] = useState<'local' | 'yt' | 'fallback'>('local');

  const resolvedThumbSrc =
    thumbStage === 'local'
      ? featuredProject.thumbnailSrc
      : buildYoutubeThumbnailUrl(featuredProject.youtubeId, 'maxresdefault');

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="py-12 sm:py-16 lg:pt-[92px] lg:pb-[104px]"
    >
      <div className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] items-center gap-9 sm:gap-11 lg:gap-[clamp(36px,4.3vw,70px)]">
        {/* Left Column: Clean Human Editorial Hierarchy */}
        <div className="min-w-0">
          {/* Step 1: Role Kicker */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_QUINT }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5"
          >
            <p className="text-[14px] sm:text-[15px] font-medium text-ink-muted tracking-[0.01em]">
              <span className="text-ink-display font-semibold">{content.brandName}</span>
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              <span>@{content.fullHandle}</span>
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              <span className="text-editorial-gold font-semibold tracking-wide">
                {content.kickerRole}
              </span>
            </p>
          </motion.div>

          {/* Step 2: Display Headline */}
          <motion.h1
            id="hero-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.06, ease: EASE_OUT_QUINT }}
            className="font-display text-[clamp(38px,4.2vw,64px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink-display mb-8 text-balance"
          >
            {content.heroHeadlinePrefix}
            <span className="text-editorial">{content.heroHeadlineHighlight}</span>
            {content.heroHeadlineSuffix}
            <span className="text-accent">.</span>
          </motion.h1>

          {/* Step 3: Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.12, ease: EASE_OUT_QUINT }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href={content.heroPrimaryCta.href}
              className="group min-h-[52px] sm:min-h-[56px] inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] sm:text-[16px] font-bold rounded-[14px] border border-accent bg-accent text-accent-ink hover:bg-accent-hover hover:border-accent-hover active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 transition-[transform,background-color,border-color,color] duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span>{content.heroPrimaryCta.label}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={content.heroSecondaryCta.href}
              className="min-h-[52px] sm:min-h-[56px] inline-flex items-center justify-center px-6 py-3 text-[15px] sm:text-[16px] font-bold rounded-[14px] border border-line bg-surface text-ink hover:bg-surface-hover hover:border-line-interactive hover:text-ink-display active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 transition-[transform,background-color,border-color,color] duration-150 ease-out whitespace-nowrap shrink-0"
            >
              {content.heroSecondaryCta.label}
            </a>
          </motion.div>
        </div>

        {/* Step 4: Featured video preview */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.1, ease: EASE_OUT_QUINT }}
          className="bg-surface border border-line hover:border-line-interactive p-2 sm:p-2.5 rounded-[20px] sm:rounded-[24px] min-w-0 transition-[border-color] duration-200 ease-out shadow-[0_18px_48px_rgba(20,20,20,0.55)]"
        >
          <button
            type="button"
            onClick={() => onOpenCinema(featuredProject)}
            aria-label={`Open featured video "${featuredProject.title}"`}
            className="group relative block w-full aspect-video overflow-hidden rounded-[14px] sm:rounded-[16px] bg-chrome text-left cursor-pointer transition-transform duration-150 ease-out active:scale-[0.99]"
          >
            {thumbStage !== 'fallback' ? (
              <img
                src={resolvedThumbSrc}
                width={1280}
                height={720}
                fetchPriority="high"
                decoding="async"
                alt={`Preview of ${featuredProject.title} edited by Frank`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setThumbStage((prev) => (prev === 'local' ? 'yt' : 'fallback'))
                }
                className="w-full h-full object-cover object-center will-change-transform transition-transform duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.025]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-chrome p-6 text-center">
                <span className="font-display text-xl font-bold text-ink-display">
                  {featuredProject.title}
                </span>
                <span className="text-sm text-ink-muted mt-1">
                  {featuredProject.channelName}
                </span>
              </div>
            )}

            {/* Subtle bottom gradient keeps the caption readable without covering the thumbnail. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-canvas-deep/85 via-canvas-deep/15 to-transparent transition-opacity duration-200"
            />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-[12px] sm:text-[13px] font-medium text-ink-secondary">
                  <span className="text-editorial-gold font-semibold">
                    {content.heroFeaturedBadge}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{featuredProject.channelName}</span>
                </p>
                <p className="text-[16px] sm:text-[19px] font-bold text-ink-display truncate mt-0.5">
                  {featuredProject.title}
                </p>
              </div>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
