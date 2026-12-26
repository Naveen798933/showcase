import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { getShowcaseStats } from '../data/projects';

export function Footer() {
  const stats = getShowcaseStats();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-obsidian-950">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="font-display text-lg font-semibold tracking-tight text-white">
              Vanguard<span className="text-accent-cyan">.</span>
            </Link>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              100% static, frontend-only project showcase. Driven entirely by{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-accent-cyan">
                src/data/projects.ts
              </code>{' '}
              with zero backend, zero database, and zero external CMS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/example"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href="https://linkedin.com/in/example"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} Vanguard Showcase &middot; {stats.totalProjects} projects &middot;{' '}
            {stats.techCount} technologies indexed
          </p>
          <p className="font-mono">Built with React · TypeScript · Three.js · GSAP · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
