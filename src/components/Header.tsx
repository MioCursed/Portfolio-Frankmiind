import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Locale, PortfolioContent } from '../data/portfolioData';

interface HeaderProps {
  content: PortfolioContent;
  locale: Locale;
  onToggleLocale: (nextLocale: Locale) => void;
}

export function Header({ content, locale, onToggleLocale }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const prefersReducedMotion = useReducedMotion();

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
    <header className="sticky top-0 z-30 border-b border-[rgba(185,203,217,0.18)] bg-[#2b302c]/95 backdrop-blur-xl">
      <div className="mx-auto flex w-[min(1200px,calc(100%-32px))] flex-wrap items-center justify-between gap-x-5 gap-y-3 py-3 sm:w-[min(1200px,calc(100%-64px))] lg:h-[80px] lg:flex-nowrap lg:py-0 xl:w-[min(1200px,calc(100%-96px))]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          aria-label="FrankMiind, home"
          className="font-display text-[26px] sm:text-[29px] font-extrabold tracking-[-0.06em] leading-none text-[#fbfbfb] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          {content.brandName}
          <span className="text-[#f3e5dc]">.</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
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
                  className={`group relative snap-start py-1 text-[14px] font-medium transition-colors duration-200 sm:text-[15px] whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#fbfbfb]' : 'text-[#d4dae8] hover:text-[#fbfbfb]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] rounded-full origin-left transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100 bg-[#f3e5dc]'
                        : 'scale-x-0 group-hover:scale-x-100 bg-[#b9cbd9]'
                    }`}
                  />
                </a>
              );
            })}
          </div>
        </nav>

        <div className="order-2 ml-auto flex shrink-0 items-center gap-2.5 sm:gap-3 lg:order-3">
          <button
            type="button"
            onClick={() => onToggleLocale(nextLocale)}
            aria-label={content.languageToggleAriaLabel}
            title={content.languageToggleAriaLabel}
            className="group inline-flex min-h-[62px] min-w-[54px] flex-col items-center justify-center gap-1 rounded-[14px] border border-[rgba(185,203,217,0.22)] bg-[#37403b]/75 px-2 py-1.5 text-[#fbfbfb] shadow-sm backdrop-blur-md transition-all duration-200 hover:border-[#f3e5dc]/70 hover:bg-[#456c7b]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3e5dc] cursor-pointer shrink-0"
          >
            <span className="relative inline-flex h-3.5 items-center justify-center overflow-hidden font-mono text-[10px] font-bold tracking-[0.16em] text-[#f3e5dc]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={shortCode}
                  initial={prefersReducedMotion ? false : { y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { y: -6, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="block leading-none"
                >
                  {shortCode}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-full border border-[rgba(185,203,217,0.24)] bg-[#f3e5dc]/10 shadow-[0_4px_14px_rgba(0,0,0,0.24)] backdrop-blur-md transition-transform duration-200 group-hover:scale-105">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={flagSrc}
                  src={flagSrc}
                  alt=""
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="h-full w-full object-contain p-0.5"
                />
              </AnimatePresence>
            </span>
          </button>

          <a
            href="#contact"
            aria-current={activeSection === 'contact' ? 'true' : undefined}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-[12px] border px-3.5 py-2.5 text-[13px] font-semibold text-[#fbfbfb] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#f3e5dc] hover:bg-[#456c7b] sm:px-4 sm:text-[14px] whitespace-nowrap shrink-0 ${
              activeSection === 'contact'
                ? 'border-[#f3e5dc] bg-[#456c7b]'
                : 'border-[rgba(185,203,217,0.28)]'
            }`}
          >
            <span>{content.headerContactLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-[#b9cbd9]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
