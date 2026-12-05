import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PortfolioContent } from '../data/portfolioData';
import { EASE_OUT_QUINT } from '../utils/motionConfig';
import { Connector, Panel } from './Layout';

interface HeroProps {
  content: PortfolioContent;
}

export function Hero({ content }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [avatarError, setAvatarError] = useState(false);

  return (
    <div id="home" className="pt-12 sm:pt-16">
      {/* Avatar */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: EASE_OUT_QUINT }}
        className="relative z-10 mx-auto h-[104px] w-[104px] sm:h-[120px] sm:w-[120px] overflow-hidden rounded-full border-[3px] border-white bg-black"
      >
        {!avatarError ? (
          <img
            src={content.about.avatarSrc}
            width={120}
            height={120}
            fetchPriority="high"
            decoding="async"
            alt={content.about.avatarAlt}
            onError={() => setAvatarError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center font-display text-2xl font-extrabold text-white">
            F
          </div>
        )}
      </motion.div>

      <Connector size="sm" />

      {/* Name + niche */}
      <Panel labelledBy="hero-title" widthClassName="max-w-[460px]" className="px-8 py-9 sm:px-12 sm:py-10 text-center">
        <h1
          id="hero-title"
          className="font-display text-[clamp(56px,11vw,80px)] font-extrabold leading-none tracking-[-0.02em] text-white"
        >
          {content.brandName}
        </h1>
        <p className="mt-6 text-[16px] sm:text-[18px] font-semibold leading-snug text-white text-balance">
          {content.heroTagline}
        </p>
      </Panel>

      <Connector size="sm" />

      {/* Primary CTA */}
      <div className="relative z-10 flex justify-center">
        <a
          href={content.heroPrimaryCta.href}
          className="inline-flex min-h-[64px] min-w-[240px] items-center justify-center rounded-full border-[3px] border-white bg-black px-10 text-[17px] sm:text-[19px] font-bold text-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-black active:scale-[0.97]"
        >
          {content.heroPrimaryCta.label}
        </a>
      </div>
    </div>
  );
}
