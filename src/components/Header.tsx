import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Locale, PortfolioContent } from '../data/portfolioData';
import { EASE_OUT_QUINT, SPRING_NAV } from '../utils/motionConfig';

interface HeaderProps {
  content: PortfolioContent;
  locale: Locale;
  onToggleLocale: (nextLocale: Locale) => void;
}

export function Header({ content, locale, onToggleLocale }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const timelineProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = ['home', 'short', 'long', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.28) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.28)
          );
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextLocale: Locale = locale === 'en-US' ? 'pt-BR' : 'en-US';
  const shortCode = locale === 'en-US' ? 'EN' : 'BR';
  const flagSrc = locale === 'en-US' ? '/assets/language-us.png' : '/assets/language-br.png';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-chrome/95 backdrop-blur-xl">
      <div className="mx-auto flex w-[min(1200px,calc(100%-32px))] flex-wrap items-center justify-between gap-x-5 gap-y-3 py-3 sm:w-[min(1200px,calc(100%-64px))] lg:h-[80px] lg:flex-nowrap lg:py-0 xl:w-[min(1200px,calc(100%-96px))]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          aria-label="FrankMiind, home"
          className="font-display text-[26px] sm:text-[29px] font-extrabold tracking-[-0.06em] leading-none text-ink-display whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          {content.brandName}
          <span className="text-accent">.</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <motion.nav
          layoutScroll
          aria-label="Main navigation"
          className="order-3 -mx-1 w-[calc(100%+8px)] snap-x snap-mandatory overflow-x-auto no-scrollbar py-1 lg:order-2 lg:mx-0 lg:w-auto lg:snap-none"
        >
          <div className="flex items-center gap-5 px-1 sm:gap-7 lg:gap-6">
            {content.navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative snap-start py-1 text-[14px] font-medium transition-colors duration-150 ease-out sm:text-[15px] whitespace-nowrap shrink-0 ${
                    isActive ? 'text-ink-display' : 'text-ink-secondary hover:text-ink-display'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="header-nav-indicator"
                      transition={SPRING_NAV}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-accent"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full origin-left scale-x-0 bg-ink-muted transition-transform duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </motion.nav>

        <div className="order-2 ml-auto flex shrink-0 items-center gap-2.5 sm:gap-3 lg:order-3">
          <button
            type="button"
            onClick={() => onToggleLocale(nextLocale)}
            aria-label={content.languageToggleAriaLabel}
            title={content.languageToggleAriaLabel}
            className="group relative inline-grid h-[38px] w-[52px] place-items-center overflow-hidden rounded-[10px] p-0 border-0 bg-transparent shadow-[0_4px_14px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.04] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={locale}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.15, ease: EASE_OUT_QUINT }}
                className="relative grid h-full w-full place-items-center overflow-hidden rounded-[10px]"
              >
                <img
                  src={flagSrc}
                  width={512}
                  height={512}
                  decoding="async"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-[1.32] object-cover blur-[1.2px] brightness-[0.9] saturate-[1.1]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/15 transition-colors duration-150 group-hover:bg-black/5"
                />
                <span className="relative z-10 font-sans text-[13px] font-extrabold leading-none tracking-[0.03em] text-ink-display drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] select-none">
                  {shortCode}
                </span>
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            aria-current={activeSection === 'contact' ? 'true' : undefined}
            className={`group inline-flex h-[42px] items-center gap-1.5 rounded-[12px] border px-3.5 text-[13px] font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out hover:border-line-interactive hover:bg-surface-hover active:scale-[0.97] sm:px-4 sm:text-[14px] whitespace-nowrap shrink-0 ${
              activeSection === 'contact'
                ? 'border-line-interactive bg-surface-selected text-ink-display'
                : 'border-line bg-surface text-ink'
            }`}
          >
            <span>{content.headerContactLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 text-ink-muted transition-[transform,color] duration-150 ease-out group-hover:text-accent [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {!prefersReducedMotion && (
        <motion.div
          data-testid="timeline-progress"
          aria-hidden="true"
          style={{ scaleX: timelineProgress }}
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] origin-left bg-accent will-change-transform"
        />
      )}
    </header>
  );
}
