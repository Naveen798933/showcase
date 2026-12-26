import { forwardRef, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import { resolveAssetUrl, type Project } from '../data/projects';
import { StatusBadge } from './StatusBadge';

export type ProjectViewMode = 'grid' | 'list';

interface ProjectCardProps {
  project: Project;
  index?: number;
  featuredLayout?: boolean;
  viewMode?: ProjectViewMode;
  onSelectTech?: (tech: string) => void;
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard(
  { project, index = 0, featuredLayout = false, viewMode = 'grid', onSelectTech },
  ref
) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  }, []);

  const isList = viewMode === 'list';
  const visibleTech = project.techStack.slice(0, isList ? 5 : featuredLayout ? 5 : 4);
  const extraTechCount = Math.max(0, project.techStack.length - visibleTech.length);

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      style={
        {
          '--x': `${spotlight.x}%`,
          '--y': `${spotlight.y}%`,
        } as React.CSSProperties
      }
      className={`glass-card glass-card-hover group relative flex h-full overflow-hidden rounded-2xl ${
        isList
          ? 'flex-col sm:flex-row sm:items-stretch'
          : featuredLayout
            ? 'flex-col md:col-span-2 lg:grid lg:grid-cols-12'
            : 'flex-col'
      }`}
    >
      {/* Interactive cursor radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-radial-glow opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Thumbnail */}
      <Link
        to={`/projects/${project.id}`}
        className={`relative block shrink-0 overflow-hidden bg-obsidian-900 ${
          isList
            ? 'aspect-[16/10] sm:aspect-auto sm:w-64 md:w-72'
            : featuredLayout
              ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]'
              : 'aspect-[16/10]'
        }`}
        aria-label={`Open case study for ${project.title}`}
      >
        <img
          src={resolveAssetUrl(project.thumbnail)}
          alt={`${project.title} preview screenshot`}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-obsidian-950/10 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <StatusBadge status={project.status} />
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/30 bg-obsidian-950/75 px-2.5 py-0.5 text-[11px] font-medium text-accent-cyan backdrop-blur-md">
              <Star className="h-3 w-3 fill-accent-cyan" />
              Featured
            </span>
          )}
        </div>

        {/* Category pill bottom left */}
        {!isList && (
          <div className="absolute bottom-3 left-3">
            <span className="rounded-full border border-white/10 bg-obsidian-950/75 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div
        className={`relative z-10 flex flex-1 flex-col p-5 sm:p-6 ${
          isList
            ? 'sm:justify-between'
            : featuredLayout
              ? 'lg:col-span-5 lg:justify-between lg:p-8'
              : ''
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              {isList && (
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {project.category} · {project.year}
                </p>
              )}
              <Link to={`/projects/${project.id}`} className="group/title">
                <h3
                  className={`font-display font-semibold tracking-tight text-white transition group-hover/title:text-accent-cyan ${
                    featuredLayout && !isList ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'
                  }`}
                >
                  {project.title}
                </h3>
              </Link>
            </div>
            {!isList && (
              <span className="shrink-0 font-mono text-xs text-slate-500">{project.year}</span>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {featuredLayout && !isList
              ? project.description.slice(0, 175) + (project.description.length > 175 ? '…' : '')
              : project.tagline}
          </p>

          {/* Tech stack pills (clickable to filter) */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) =>
              onSelectTech ? (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onSelectTech(tech)}
                  title={`Filter by ${tech}`}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-accent-cyan/40 hover:bg-accent-cyan/10 hover:text-accent-cyan"
                >
                  {tech}
                </button>
              ) : (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tech}
                </span>
              )
            )}
            {extraTechCount > 0 && (
              <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-slate-500">
                +{extraTechCount}
              </span>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-accent-cyan"
          >
            Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo (opens in new tab)`}
              className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/25 bg-accent-cyan/10 px-3 py-1.5 text-xs font-medium text-accent-cyan transition hover:border-accent-cyan/50 hover:bg-accent-cyan/20"
            >
              Live
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
});
