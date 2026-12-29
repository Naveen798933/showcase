import { Cpu, Gauge, Layers, ShieldCheck } from 'lucide-react';

const capabilities = [
  {
    icon: Layers,
    title: 'Architecture & Scalability',
    description:
      'Strongly typed TypeScript codebases, clean state boundaries, modular component primitives, and a focus on maintainable dependencies.',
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
      'Code-split vendor bundles, lazy-loaded media, GPU-composited animations, and a focus on smooth interactions and efficient rendering.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessibility & Quality',
    description:
      'Semantic HTML landmarks, keyboard navigation, focus-visible indicators, ARIA roles, and automatic prefers-reduced-motion fallbacks.',
  },
];

const tones = [
  'bg-accent-violet text-white',
  'bg-accent-coral text-obsidian-950',
  'bg-accent-cyan text-obsidian-950',
  'bg-obsidian-950 text-white',
];

export function AboutSection() {
  return (
    <section
      id="capabilities"
      className="relative bg-[#F6F2EA] py-24 text-obsidian-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-violet">
              Engineering Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Crafted for speed, clarity, and maintainability.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Every project in this showcase is built with recruiter and engineering-team evaluation
            in mind — clean code, thoughtful UX, and verifiable live demos.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          {capabilities.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              data-stack
              style={{ top: 100 + index * 16 }}
              className={`sticky mb-8 min-h-[260px] origin-top rounded-[2rem] p-8 shadow-xl last:mb-0 sm:p-10 ${tones[index % tones.length]}`}
            >
              <Icon className="h-10 w-10" aria-hidden="true" />
              <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">{title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
