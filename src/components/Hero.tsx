import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { getShowcaseStats } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { HeroScene } from './HeroScene';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const stats = getShowcaseStats();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Background texture + subtle radial fade */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Interactive Three.js WebGL background */}
      <HeroScene />

      {/* Bottom fade into showcase section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian-950 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Recruiter availability pill */}
          <div data-hero-stagger className="mb-6 inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Senior Frontend &amp; Full-Stack Opportunities
            </span>
          </div>

          <h1
            data-hero-stagger
            className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Engineering products with{' '}
            <span className="text-gradient-accent">precision, motion</span> &amp; measurable craft.
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            A recruiter-focused showcase of shipped web applications, interactive 3D experiences,
            developer tools, and design systems. Every project below is dynamically rendered from a
            single typed registry with live demos, architecture notes, and source code.
          </p>

          {/* CTAs */}
          <div data-hero-stagger className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-obsidian-950 transition hover:bg-slate-200"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href="https://github.com/example"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Sparkles className="h-4 w-4 text-accent-cyan" />
              View GitHub
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>
          </div>

          {/* Live derived metrics strip */}
          <div
            data-hero-stagger
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/[0.09] pt-8 sm:gap-10"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {stats.totalProjects}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Shipped Builds</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-accent-cyan sm:text-3xl">
                {stats.liveCount}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Live Demos</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {stats.techCount}+
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
