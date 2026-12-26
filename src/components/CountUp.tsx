import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** Counts up to the real value once. The final number is rendered by default. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: value,
      duration: 1.6,
      delay: 0.4,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = String(Math.round(state.n));
      },
    });
    return () => {
      tween.kill();
      el.textContent = String(value);
    };
  }, [value, reduced]);

  return <span ref={ref}>{value}</span>;
}
