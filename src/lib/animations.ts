import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Cinematic timing and easing constants
export const ANIMATION_CONFIG = {
  ease: {
    cinematic: 'power4.out',
    smooth: 'power2.out',
    editorial: 'expo.out',
    snap: 'back.out(1.4)'
  },
  duration: {
    fast: 0.35,
    normal: 0.75,
    slow: 1.2,
    cinematic: 1.8
  },
  stagger: {
    fast: 0.05,
    normal: 0.1,
    relaxed: 0.18
  }
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Standard staggered reveal for section content
 */
export const animateSectionIn = (
  container: HTMLElement | null,
  elements: (HTMLElement | null | undefined)[],
  options?: {
    trigger?: HTMLElement | null;
    start?: string;
    delay?: number;
  }
) => {
  if (!container || prefersReducedMotion()) return null;

  const validElements = elements.filter(Boolean);
  if (validElements.length === 0) return null;

  const trigger = options?.trigger || container;

  return gsap.fromTo(
    validElements,
    {
      opacity: 0,
      y: 35,
      filter: 'blur(4px)'
    },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.ease.editorial,
      stagger: ANIMATION_CONFIG.stagger.normal,
      delay: options?.delay || 0,
      scrollTrigger: {
        trigger: trigger,
        start: options?.start || 'top 82%',
        toggleActions: 'play none none none',
        once: true
      }
    }
  );
};
