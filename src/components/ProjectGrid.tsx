import { AnimatePresence, motion } from 'framer-motion';
import { FolderSearch, RotateCcw, Star } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectCard, type ProjectViewMode } from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  isFiltered: boolean;
  viewMode: ProjectViewMode;
  onSelectTech: (tech: string) => void;
  onReset: () => void;
}

export function ProjectGrid({
  projects,
  isFiltered,
  viewMode,
  onSelectTech,
  onReset,
}: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card flex flex-col items-center justify-center rounded-2xl px-6 py-20 text-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400">
          <FolderSearch className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold text-white">No matching projects</h3>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          No projects match your current search query or filter combination. Try loosening a filter
          or resetting back to the full showcase.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:bg-slate-200"
        >
          <RotateCcw className="h-4 w-4" />
          Reset All Filters
        </button>
      </motion.div>
    );
  }

  const gridClass =
    viewMode === 'list'
      ? 'grid grid-cols-1 gap-4'
      : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  // When unfiltered in default curated order, clearly separate Featured (7) & Additional (3)
  if (!isFiltered) {
    const featured = projects.filter((p) => p.featured);
    const additional = projects.filter((p) => !p.featured);

    return (
      <div className="space-y-16">
        {/* Featured Projects (7) */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-2.5">
              <Star className="h-4 w-4 fill-accent-cyan text-accent-cyan" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">
                Featured Projects
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-400">{featured.length} builds</span>
          </div>

          <motion.div layout className={gridClass}>
            <AnimatePresence mode="popLayout">
              {featured.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  viewMode={viewMode}
                  onSelectTech={onSelectTech}
                  featuredLayout={viewMode === 'grid' && index === 0}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Additional Projects & Previews (3) */}
        {additional.length > 0 && (
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Additional Projects &amp; Previews
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Frontend previews, read-only sample catalogs, and local editor prototypes.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {additional.length} projects
              </span>
            </div>

            <motion.div layout className={gridClass}>
              <AnimatePresence mode="popLayout">
                {additional.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    viewMode={viewMode}
                    onSelectTech={onSelectTech}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </div>
    );
  }

  // Filtered or custom sorted flat view
  return (
    <motion.div layout className={gridClass}>
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            viewMode={viewMode}
            onSelectTech={onSelectTech}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
