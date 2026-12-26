import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Gauge, Layers, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    icon: Layers,
    title: 'Architecture & Scalability',
    description:
      'Strongly typed TypeScript codebases, clean state boundaries, modular component primitives, and zero unnecessary dependencies.',
  },
  {
    icon: Cpu,
    title: 'Creative Engineering & 3D',
    description:
      'GPU-accelerated Three.js scenes, custom GLSL shaders, smooth GSAP scroll choreography, and Framer Motion layout transitions.',
  },
  {
    icon: Gauge,
    title: 'Performance by Default',
    description:
      'Code-split vendor bundles, lazy-loaded media, GPU-composited animations, and tight frame budgets verified for smooth 60 FPS interaction.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessibility & Quality',
    description:
      'Semantic HTML landmarks, keyboard navigation, focus-visible indicators, ARIA roles, and automatic prefers-reduced-motion fallbacks.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-capability-card]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">
              Engineering Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Crafted for speed, clarity, and maintainability.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Every project in this showcase is built with recruiter and engineering-team evaluation
            in mind — clean code, thoughtful UX, and verifiable live demos.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              data-capability-card
              className="glass-card group rounded-2xl p-6 transition duration-300 hover:border-white/20"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent-cyan transition group-hover:border-accent-cyan/40 group-hover:bg-accent-cyan/10">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
