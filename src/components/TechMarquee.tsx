import { getAllTechnologies } from '../data/projects';

interface TechMarqueeProps {
  onSelectTech?: (tech: string) => void;
}

export function TechMarquee({ onSelectTech }: TechMarqueeProps) {
  const technologies = getAllTechnologies();
  const loopItems = [...technologies, ...technologies];

  return (
    <div
      aria-label="Technologies used across projects"
      className="relative overflow-hidden border-y border-white/[0.06] bg-obsidian-950/70 py-4"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-obsidian-950 to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-obsidian-950 to-transparent sm:w-32"
      />

      <div className="marquee-track flex w-max items-center gap-3">
        {loopItems.map((tech, idx) => (
          <button
            key={`${tech}-${idx}`}
            type="button"
            onClick={() => {
              onSelectTech?.(tech);
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-1.5 font-mono text-xs text-slate-300 transition hover:border-accent-cyan/40 hover:bg-accent-cyan/10 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan/70" aria-hidden="true" />
            {tech}
          </button>
        ))}
      </div>
    </div>
  );
}
