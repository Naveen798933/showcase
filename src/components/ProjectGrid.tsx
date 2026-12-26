import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderSearch, RotateCcw, Globe, FlaskConical, ChevronDown, ChevronUp } from 'lucide-react';
import type { Project } from '../data/projects';
import { isLiveStatus } from '../data/projectStatus';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectCard, type ProjectViewMode } from './ProjectCard';

const INITIAL_VISIBLE_COUNT = 3;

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
  const [showAll, setShowAll] = useState(false);
  const reducedMotion = useReducedMotion();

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
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent-cyan px-5 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:brightness-110"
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

  // Default view: deployed applications and websites come before demos and prototypes.
  if (!isFiltered) {
    const live = projects.filter((project) => isLiveStatus(project.status));
    const demos = projects.filter((project) => !isLiveStatus(project.status));
    const visibleLive = showAll ? live : live.slice(0, INITIAL_VISIBLE_COUNT);
    const hasMore = projects.length > visibleLive.length;
    const remainingCount = projects.length - visibleLive.length;

    const handleShowLess = () => {
      setShowAll(false);
      document.getElementById('projects')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    };

    return (
      <div className="space-y-16">
        {live.length > 0 && (
          <section aria-labelledby="live-projects-heading">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2.5">
                <Globe className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <h3 id="live-projects-heading" className="font-display text-xl font-semibold text-white">
                  Live Projects
                </h3>
              </div>
              <span className="shrink-0 font-mono text-xs text-emerald-300">{live.length} live</span>
            </div>
            <motion.div layout className={gridClass}>
              <AnimatePresence mode="popLayout">
                {visibleLive.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    viewMode={viewMode}
                    onSelectTech={onSelectTech}
                    featuredLayout={showAll && viewMode === 'grid' && index === 0 && project.featured}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        )}

        <AnimatePresence initial={false}>
          {showAll && demos.length > 0 && (
            <motion.section
              key="demos-section"
              aria-labelledby="demo-projects-heading"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <FlaskConical className="h-5 w-5 text-amber-300" aria-hidden="true" />
                    <h3 id="demo-projects-heading" className="font-display text-xl font-semibold text-white">
                      Demos &amp; Prototypes
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Interactive demos, read-only catalogs and local prototypes.
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-400">{demos.length} projects</span>
              </div>
              <motion.div layout className={gridClass}>
                <AnimatePresence mode="popLayout">
                  {demos.map((project, index) => (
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
            </motion.section>
          )}
        </AnimatePresence>

        {(hasMore || (showAll && projects.length > INITIAL_VISIBLE_COUNT)) && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center pt-2"
          >
            {!showAll ? (
              <motion.button
                type="button"
                onClick={() => setShowAll(true)}
                whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="glass-card glass-card-hover group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:border-accent-cyan/50 hover:text-accent-cyan"
                aria-expanded={false}
              >
                <span>View More Projects</span>
                <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-mono text-xs text-accent-cyan">
                  +{remainingCount}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex text-accent-cyan"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={handleShowLess}
                whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="glass-card glass-card-hover inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-accent-cyan/40 hover:text-accent-cyan"
                aria-expanded={true}
              >
                <span>Show Less</span>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            )}
          </motion.div>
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
