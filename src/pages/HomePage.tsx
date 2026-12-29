import { useMemo, useRef, useState } from 'react';
import { useShowcaseMotion } from '../hooks/useShowcaseMotion';
import { motion } from 'framer-motion';
import {
  getAllCategories,
  getAllStatuses,
  getAllTechnologies,
  projects,
} from '../data/projects';
import { compareLiveFirst } from '../data/projectStatus';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Hero } from '../components/Hero';
import { SpotlightRail } from '../components/SpotlightRail';
import { TechMarquee } from '../components/TechMarquee';
import { ProjectFilters, type SortOption } from '../components/ProjectFilters';
import { ProjectGrid } from '../components/ProjectGrid';
import type { ProjectViewMode } from '../components/ProjectCard';
import { CaseStudies } from '../components/CaseStudies';
import { HireMe } from '../components/HireMe';
import { AboutMe } from '../components/AboutMe';
import { AboutSection } from '../components/AboutSection';
import { Credentials } from '../components/Credentials';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useShowcaseMotion(pageRef);

  useDocumentTitle({
    title: 'Kota Naveen — Selected Engineering Projects',
    description:
      'Explore live engineering projects, demos, and prototypes across Full Stack, AI/FinTech, Enterprise Software, Systems Engineering, and Interactive UI.',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('live');
  const [viewMode, setViewMode] = useState<ProjectViewMode>('grid');

  const categories = useMemo(() => getAllCategories(), []);
  const statuses = useMemo(() => getAllStatuses(), []);
  const technologies = useMemo(() => getAllTechnologies(), []);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All' ||
    selectedTech !== 'All' ||
    featuredOnly;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) return false;
      if (selectedStatus !== 'All' && project.status !== selectedStatus) return false;
      if (selectedTech !== 'All' && !project.techStack.includes(selectedTech)) return false;
      if (featuredOnly && !project.featured) return false;

      if (query) {
        const haystack = [
          project.title,
          project.subtitle,
          project.description,
          project.category,
          project.status,
          project.scopeNote,
          ...project.techStack,
          ...project.features,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      // Keep confirmed live deployments first; retain curated order within each group.
      return compareLiveFirst(a, b);
    });
  }, [searchQuery, selectedCategory, selectedStatus, selectedTech, featuredOnly, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setSelectedTech('All');
    setFeaturedOnly(false);
    setSortBy('live');
  };

  const handleSelectTech = (tech: string) => {
    setSelectedTech((prev) => (prev === tech ? 'All' : tech));
  };

  return (
    <motion.div
      ref={pageRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <div className="overflow-hidden py-6">
        <TechMarquee onSelectTech={(tech) => setSelectedTech(tech)} />
      </div>

      <SpotlightRail />

      {/* Main Showcase Section */}
      <section id="projects" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">
                My work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Selected Engineering Projects
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Filter by category, status, or tech stack — or press{' '}
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                /
              </kbd>{' '}
              to search,{' '}
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                ⌘K
              </kbd>{' '}
              to quick-jump.
            </p>
          </div>

          <div className="mb-10">
            <ProjectFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              statuses={statuses}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              technologies={technologies}
              selectedTech={selectedTech}
              onTechChange={setSelectedTech}
              featuredOnly={featuredOnly}
              onFeaturedToggle={() => setFeaturedOnly((prev) => !prev)}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              resultCount={filteredProjects.length}
              totalCount={projects.length}
              hasActiveFilters={hasActiveFilters}
              onReset={handleReset}
            />
          </div>

          <ProjectGrid
            projects={filteredProjects}
            isFiltered={hasActiveFilters || sortBy !== 'live'}
            viewMode={viewMode}
            onSelectTech={handleSelectTech}
            onReset={handleReset}
          />
        </div>
      </section>

      <CaseStudies />
      <HireMe />
      <AboutMe />
      <Credentials />
      <AboutSection />
      <ContactSection />
    </motion.div>
  );
}
