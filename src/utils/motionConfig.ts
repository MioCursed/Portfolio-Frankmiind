import type { Transition } from 'motion/react';

/**
 * Emil Kowalski / animations.dev easing & timing tokens tailored for
 * editorial video-timeline precision (zero bounce, ≤ 300ms UI interactions).
 */
export const EASE_OUT_QUINT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT_CUBIC: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

export const SPRING_NAV: Transition = {
  type: 'spring',
  duration: 0.24,
  bounce: 0,
};

export const MODAL_ENTER: Transition = {
  duration: 0.22,
  ease: EASE_OUT_QUINT,
};

export const MODAL_EXIT: Transition = {
  duration: 0.17,
  ease: EASE_OUT_QUINT,
};

export const SECTION_REVEAL: Transition = {
  duration: 0.34,
  ease: EASE_OUT_QUINT,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
} as const;
