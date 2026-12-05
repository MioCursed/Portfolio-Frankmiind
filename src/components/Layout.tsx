import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SECTION_REVEAL, VIEWPORT_ONCE } from '../utils/motionConfig';

/**
 * Carrd-style building blocks: every section is its own black box with a
 * solid white border, and boxes are linked by a vertical white line.
 */

interface PanelProps {
  id?: string;
  labelledBy?: string;
  /** Tailwind max-width class for the box. */
  widthClassName?: string;
  className?: string;
  children: ReactNode;
}

export function Panel({
  id,
  labelledBy,
  widthClassName = 'max-w-[720px]',
  className = '',
  children,
}: PanelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={SECTION_REVEAL}
      className={`relative z-10 mx-auto w-full ${widthClassName} border-[3px] border-white bg-black shadow-[0_2px_2px_rgba(255,255,255,0.9)] ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function Connector({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 mx-auto w-[3px] bg-white ${
        size === 'lg' ? 'h-[72px] sm:h-[112px]' : 'h-[40px] sm:h-[56px]'
      }`}
    />
  );
}

export function PanelHeading({ id, text }: { id: string; text: string }) {
  return (
    <h2
      id={id}
      className="font-display text-center text-[clamp(40px,7vw,72px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-white"
    >
      {text}
    </h2>
  );
}
