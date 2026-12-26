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
      className="relative z-10 -mx-4 -rotate-2 overflow-hidden bg-accent-cyan py-4 shadow-2xl"
    >
      <div className="marquee-track flex w-max items-center gap-3">
        {loopItems.map((tech, idx) => (
          <button
            key={`${tech}-${idx}`}
            type="button"
            onClick={() => {
              onSelectTech?.(tech);
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-obsidian-950 px-4 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-accent-violet"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan/70" aria-hidden="true" />
            {tech}
          </button>
        ))}
      </div>
    </div>
  );
}
