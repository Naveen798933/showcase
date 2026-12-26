import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import type { ProjectCategory, ProjectStatus } from '../data/projects';
import type { ProjectViewMode } from './ProjectCard';

export type SortOption = 'featured' | 'newest' | 'title';

interface ProjectFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: ProjectCategory[];
  selectedCategory: ProjectCategory | 'All';
  onCategoryChange: (category: ProjectCategory | 'All') => void;
  statuses: ProjectStatus[];
  selectedStatus: ProjectStatus | 'All';
  onStatusChange: (status: ProjectStatus | 'All') => void;
  technologies: string[];
  selectedTech: string | 'All';
  onTechChange: (tech: string | 'All') => void;
  featuredOnly: boolean;
  onFeaturedToggle: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ProjectViewMode;
  onViewModeChange: (mode: ProjectViewMode) => void;
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onReset: () => void;
}

export function ProjectFilters({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  statuses,
  selectedStatus,
  onStatusChange,
  technologies,
  selectedTech,
  onTechChange,
  featuredOnly,
  onFeaturedToggle,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onReset,
}: ProjectFiltersProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Global `/` shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const allCategoryTabs: Array<ProjectCategory | 'All'> = ['All', ...categories];

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5">
      {/* Row 1: Search + secondary selectors */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="project-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects, technologies, features… (press /)"
            aria-label="Search projects"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950/70 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 transition focus:border-accent-cyan/60 focus:outline-none focus:ring-1 focus:ring-accent-cyan/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Select Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Filter:</span>
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as ProjectStatus | 'All')}
            aria-label="Filter by development status"
            className="rounded-xl border border-white/10 bg-obsidian-950/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/20 focus:border-accent-cyan/60 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={selectedTech}
            onChange={(e) => onTechChange(e.target.value)}
            aria-label="Filter by technology stack"
            className="rounded-xl border border-white/10 bg-obsidian-950/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/20 focus:border-accent-cyan/60 focus:outline-none"
          >
            <option value="All">All Technologies</option>
            {technologies.map((tech) => (
              <option key={tech} value={tech}>
                {tech}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort projects"
            className="rounded-xl border border-white/10 bg-obsidian-950/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/20 focus:border-accent-cyan/60 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="title">Sort: A – Z</option>
          </select>

          <button
            type="button"
            onClick={onFeaturedToggle}
            aria-pressed={featuredOnly}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
              featuredOnly
                ? 'border-accent-cyan/50 bg-accent-cyan/15 text-accent-cyan'
                : 'border-white/10 bg-obsidian-950/70 text-slate-300 hover:border-white/20 hover:text-white'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${featuredOnly ? 'fill-accent-cyan' : ''}`} />
            Featured
          </button>
        </div>
      </div>

      {/* Row 2: Animated Category Pills + Count / Reset */}
      <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-4 md:flex-row md:items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {allCategoryTabs.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive ? 'text-obsidian-950' : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
          <span aria-live="polite">
            Showing <strong className="font-semibold text-white">{resultCount}</strong> of{' '}
            {totalCount}
          </span>

          {/* Grid / List view toggle */}
          <div
            role="group"
            aria-label="Toggle layout view"
            className="inline-flex items-center rounded-lg border border-white/10 bg-obsidian-950/70 p-0.5"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Grid view"
              className={`rounded-md p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-white text-obsidian-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-pressed={viewMode === 'list'}
              aria-label="List view"
              className={`rounded-md p-1.5 transition ${
                viewMode === 'list'
                  ? 'bg-white text-obsidian-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
