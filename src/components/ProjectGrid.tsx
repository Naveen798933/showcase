import { AnimatePresence, motion } from 'framer-motion';
import { FolderSearch, RotateCcw } from 'lucide-react';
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

  return (
    <motion.div
      layout
      className={
        viewMode === 'list'
          ? 'grid grid-cols-1 gap-4'
          : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
      }
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            viewMode={viewMode}
            onSelectTech={onSelectTech}
            featuredLayout={
              viewMode === 'grid' && !isFiltered && index === 0 && project.featured && projects.length > 2
            }
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
