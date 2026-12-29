import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { getShowcaseStats, projectManifest, resolveAssetUrl } from '../data/projects';

export function Footer() {
  const stats = getShowcaseStats();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-obsidian-950">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-12 rounded-3xl bg-[#F6F2EA] p-6 text-obsidian-950 sm:p-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Why hire me?</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed sm:text-lg">
            I don&apos;t stop at tutorials. I build complete products, put them online and share the code,
            so you can judge my work before we even speak.
          </p>
          <ul className="mt-6 grid gap-5 text-sm leading-relaxed sm:grid-cols-3">
            <li>
              <strong className="block font-display text-lg">I ship</strong>
              {stats.totalProjects} projects here, with deployment links where available and clearly labelled local prototypes.
            </li>
            <li>
              <strong className="block font-display text-lg">I work end to end</strong>
              React, Next.js, TypeScript, Node.js, Python and databases, from screen to server.
            </li>
            <li>
              <strong className="block font-display text-lg">I am honest about scope</strong>
              Demos and prototypes are labelled as such. What you read is what I built.
            </li>
          </ul>
          <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed">
            Give me a junior role and real problems. I will learn your stack quickly, ask good questions and
            take ownership of what I deliver.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:naveenwebdeveloper30@gmail.com?subject=Interview%20opportunity"
              className="rounded-full bg-obsidian-950 px-6 py-3 text-sm font-semibold text-white transition hover:brightness-125"
            >
              Invite me to interview
            </a>
            <a
              href={resolveAssetUrl('Kota-Naveen-Resume.pdf')}
              download
              className="rounded-full border border-obsidian-950/30 px-6 py-3 text-sm font-semibold transition hover:bg-obsidian-950/5"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="font-display text-lg font-semibold tracking-tight text-white">
              {projectManifest.owner}
              <span className="text-accent-cyan">.</span>
            </Link>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Software Engineer and Full Stack Developer, Vijayawada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Naveen798933"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href="https://github.com/Naveen798933/showcase"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Portfolio Source
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-10 select-none text-center font-display text-[13vw] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.18)]"
        >
          NAVEEN
        </p>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {projectManifest.owner} &middot; {stats.totalProjects} selected projects (
            {stats.featuredCount} featured, {stats.additionalCount} additional) &middot;{' '}
            {stats.techCount} technologies
          </p>
          <p className="font-mono">Built with React · TypeScript · Three.js · GSAP · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
