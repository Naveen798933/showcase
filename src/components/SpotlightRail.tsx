import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { projects, resolveAssetUrl } from '../data/projects';
import { compareLiveFirst } from '../data/projectStatus';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const picks = projects.filter((p) => p.featured && p.thumbnail).sort(compareLiveFirst).slice(0, 4);

/** Top projects move sideways while the section stays pinned. */
export function SpotlightRail() {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !section.current || !rail.current) return;
    const track = rail.current;
    const distance = () => Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? 0));
    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // measured before the triggers further down the page
          refreshPriority: 1,
        },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={section} aria-label="Spotlight projects" className="overflow-hidden">
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center gap-8 px-5 py-20 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Spotlight <span className="text-gradient-accent">builds</span>
        </h2>
        <div className={reduced ? 'overflow-x-auto' : ''}>
          <div ref={rail} className="flex w-max gap-6">
            {picks.map((project, i) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group w-[82vw] max-w-[560px] shrink-0"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
                  <img
                    src={resolveAssetUrl(project.thumbnail)}
                    alt={project.imageAlt}
                    className="shot-pan h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-accent-cyan">
                      {String(i + 1).padStart(2, '0')} · {project.category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-accent-cyan transition group-hover:rotate-45" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
