import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** Home page scroll motion. Targets are marked with data-* attributes. */
export function useShowcaseMotion(root: RefObject<HTMLDivElement | null>) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
      const cards = gsap.utils.toArray<HTMLElement>('[data-stack]');
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.92,
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 25%', scrub: true },
        });
      });
      gsap.from('[data-panel]', {
        scale: 0.86,
        ease: 'none',
        scrollTrigger: { trigger: '[data-panel]', start: 'top bottom', end: 'top 45%', scrub: true },
      });
    }, root);
    // filtering changes page height, so re-measure trigger positions
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [reduced, root]);
}
