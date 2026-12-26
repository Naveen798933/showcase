import { forwardRef, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Info, Star } from 'lucide-react';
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
  const visibleTech = project.techStack.slice(0, isList ? 5 : featuredLayout ? 6 : 4);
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
        delay: Math.min(index * 0.04, 0.24),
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

      {/* Thumbnail — actual 16:10 website screenshot */}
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
          alt={project.imageAlt}
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-obsidian-950/10 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={project.status} />
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/35 bg-obsidian-950/80 px-2.5 py-0.5 text-[11px] font-medium text-accent-cyan backdrop-blur-md">
              <Star className="h-3 w-3 fill-accent-cyan" />
              Featured
            </span>
          )}
        </div>

        {/* Category pill bottom left */}
        {!isList && (
          <div className="absolute bottom-3 left-3">
            <span className="rounded-full border border-white/10 bg-obsidian-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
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
              ? 'lg:col-span-5 lg:justify-between lg:p-7'
              : ''
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {isList && (
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {project.category}
                </p>
              )}
              <Link to={`/projects/${project.id}`} className="group/title block">
                <h3
                  className={`font-display font-semibold tracking-tight text-white transition group-hover/title:text-accent-cyan ${
                    featuredLayout && !isList ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'
                  }`}
                >
                  {project.title}
                </h3>
              </Link>
              <p className="mt-1 text-xs font-medium text-accent-cyan/90">{project.subtitle}</p>
            </div>
            <span className="shrink-0 font-mono text-xs text-slate-500">
              {String(project.order).padStart(2, '0')}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
            {featuredLayout && !isList ? project.description : project.description}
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

          {project.demoAccess && (
            <div className="mt-4 rounded-xl border border-accent-cyan/25 bg-accent-cyan/[0.06] p-3 text-xs">
              <p className="font-semibold text-accent-cyan">Public client demo login</p>
              <p className="mt-2 break-all text-slate-200"><span className="text-slate-400">Email:</span> {project.demoAccess.email}</p>
              <p className="mt-1 break-all text-slate-200"><span className="text-slate-400">Password:</span> {project.demoAccess.password}</p>
              <p className="mt-2 text-[11px] text-slate-400">Sample data only. Real access requires administrator approval.</p>
            </div>
          )}
          {/* Subtle honest scope note */}
          <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span className="line-clamp-2">{project.scopeNote}</span>
          </p>
        </div>

        {/* Footer actions — View Project + GitHub opening in new tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.07] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-obsidian-950 transition hover:bg-slate-200"
            >
              {project.viewButtonLabel || 'View Project'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              {project.sourceButtonLabel || 'GitHub'}
            </a>
          </div>

          <Link
            to={`/projects/${project.id}`}
            className="text-xs font-medium text-slate-400 transition hover:text-accent-cyan"
          >
            Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
});
