import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { PortfolioContent } from '../data/portfolioData';
import { EASE_OUT_QUINT } from '../utils/motionConfig';

interface FooterProps {
  content: PortfolioContent;
}

export function Footer({ content }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-line py-9 sm:py-11 bg-chrome">
        <div className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <a
            href="#home"
            className="font-display text-[22px] font-extrabold tracking-[-0.05em] text-ink-display whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
          >
            {content.fullHandle}
            <span className="text-accent">.</span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] sm:text-[15px] text-ink-muted"
          >
            {content.footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink-display active:text-accent-active transition-colors duration-150 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-[14px] sm:text-[15px] text-ink-muted whitespace-nowrap">
            © {currentYear} {content.fullHandle}
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            href="#top"
            id="back-to-top"
            aria-label={content.backToTopLabel}
            title={content.backToTopLabel}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.2, ease: EASE_OUT_QUINT },
            }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.95,
                    y: 6,
                    transition: { duration: 0.15, ease: EASE_OUT_QUINT },
                  }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 w-12 h-12 sm:w-[54px] sm:h-[54px] border border-line hover:border-line-interactive bg-surface-elevated hover:bg-surface-hover text-ink hover:text-ink-display rounded-[13px] grid place-items-center z-30 shadow-lg transition-[background-color,border-color,color] duration-150 ease-out will-change-transform"
          >
            <ArrowUp
              className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
