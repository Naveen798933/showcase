import { Fragment, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Sparkles, Star } from 'lucide-react';
import { getShowcaseStats, projects, resolveAssetUrl } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { HeroScene } from './HeroScene';
import { CountUp } from './CountUp';
import { StatusBadge } from './StatusBadge';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const stats = getShowcaseStats();
  const spotlightProject = projects.find((p) => p.featured) ?? projects[0];

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-word]', {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.07,
        ease: 'power4.out',
        clearProps: 'transform',
      });
      gsap.from('[data-hero-stagger]', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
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
      className="relative flex min-h-[88vh] items-center overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Background texture + subtle radial fade */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Interactive Three.js WebGL background */}
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <HeroScene />

      {/* Bottom fade into marquee */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian-950 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div data-hero-stagger className="mb-6 inline-flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_24px_-6px_rgba(202,255,71,0.35)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to Senior Frontend &amp; Full-Stack Opportunities
              </span>
            </div>

            <h1
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-[4.2rem]"
            >
              {'Kota Naveen — building full-stack, AI & interactive systems.'.split(' ').map((word, i) => (
                <Fragment key={i}>
                  <span className="word">
                    <span data-word className={i >= 4 && i <= 7 ? 'text-gradient-accent' : undefined}>
                      {word}
                    </span>
                  </span>{' '}
                </Fragment>
              ))}
            </h1>

            <p
              data-hero-stagger
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {stats.totalProjects} selected engineering projects spanning EdTech, AI/FinTech,
              Enterprise Software, Agentic Systems, and Systems Engineering — with actual website
              screenshots, live links, GitHub source, and honest scope notes.
            </p>

            {/* CTAs */}
            <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-full bg-accent-cyan px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-[0_12px_32px_-12px_rgba(255,255,255,0.4)] transition hover:brightness-110"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href="https://github.com/Naveen798933"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Sparkles className="h-4 w-4 text-accent-cyan" />
                GitHub Profile
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>
            </div>

            {/* Live derived metrics strip */}
            <div
              data-hero-stagger
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.09] pt-7 sm:gap-8"
            >
              <div>
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  <CountUp value={stats.totalProjects} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                  Selected Projects
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-accent-cyan sm:text-3xl">
                  <CountUp value={stats.featuredCount} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                  Featured Builds
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  <CountUp value={stats.techCount} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">
                  Technologies
                </p>
              </div>
            </div>
          </div>

          {/* Right Featured Spotlight Card */}
          {spotlightProject && (
            <div data-hero-stagger className="lg:col-span-5">
              <div className="float-slow">
              <Link
                to={`/projects/${spotlightProject.id}`}
                className="glass-card tilt-3d group relative block overflow-hidden rounded-3xl p-3"
                aria-label={`Open featured case study: ${spotlightProject.title}`}
              >
                {/* Specular ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent-cyan/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Preview frame */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900">
                  <img
                    src={resolveAssetUrl(spotlightProject.thumbnail)}
                    alt={`${spotlightProject.title} preview`}
                    className="aspect-[16/10] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent" />

                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/35 bg-obsidian-950/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent-cyan backdrop-blur-md">
                      <Star className="h-3 w-3 fill-accent-cyan" />
                      Spotlight
                    </span>
                    <StatusBadge status={spotlightProject.status} />
                  </div>
                </div>

                {/* Spotlight Meta */}
                <div className="px-2 pb-2 pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {spotlightProject.category}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-semibold text-white transition group-hover:text-accent-cyan">
                        {spotlightProject.title}
                      </h2>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition group-hover:border-accent-cyan/40 group-hover:bg-accent-cyan group-hover:text-obsidian-950">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {spotlightProject.tagline}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {spotlightProject.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
