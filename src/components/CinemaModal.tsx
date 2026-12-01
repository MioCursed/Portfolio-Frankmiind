import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { VideoProject } from '../data/portfolioData';
import { MODAL_ENTER, MODAL_EXIT } from '../utils/motionConfig';
import { buildYoutubeEmbedUrl } from '../utils/portfolioUtils';

interface CinemaModalProps {
  project: VideoProject | null;
  closeAriaLabel?: string;
  onClose: () => void;
}

export function CinemaModal({
  project,
  closeAriaLabel = 'Close cinema view',
  onClose,
}: CinemaModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [project, onClose]);

  const isVertical = project?.aspectRatio === '9:16';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinema-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1, transition: MODAL_ENTER }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, transition: MODAL_EXIT }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-overlay backdrop-blur-sm overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: MODAL_ENTER }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 6, transition: MODAL_EXIT }
            }
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              isVertical ? 'max-w-[430px]' : 'max-w-[1120px]'
            } bg-surface-elevated border border-line rounded-[16px] p-3 sm:p-5 shadow-2xl will-change-transform`}
          >
            <div className="flex items-center justify-between gap-4 pb-3.5 px-1">
              <div className="min-w-0">
                <p className="text-[12px] sm:text-[13px] text-ink-muted truncate">
                  <span className="text-editorial-gold font-semibold">{project.formatBadge}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{project.channelName}</span>
                  {project.note && (
                    <>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{project.note}</span>
                    </>
                  )}
                </p>
                <h3
                  id="cinema-modal-title"
                  className="font-display text-[18px] sm:text-[22px] font-bold text-ink-display truncate"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={closeAriaLabel}
                className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition-[transform,background-color,border-color,color] duration-150 ease-out hover:border-line-interactive hover:bg-surface-hover hover:text-ink-display active:scale-[0.97] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`w-full ${
                isVertical ? 'aspect-[9/16] max-h-[75vh] mx-auto' : 'aspect-video'
              } rounded-[10px] overflow-hidden bg-canvas-deep`}
            >
              <iframe
                src={buildYoutubeEmbedUrl(project.youtubeId, true, project.startSeconds)}
                title={`Cinema player — ${project.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
