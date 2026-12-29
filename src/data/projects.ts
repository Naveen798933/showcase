import rawManifest from './projects.json';

/**
 * SINGLE SOURCE OF TRUTH: src/data/projects.json
 * ----------------------------------------------
 * To add a new project:
 *  1. Add a screenshot image to `public/assets/projects/<id>.jpg`
 *  2. Append a new entry to `src/data/projects.json`
 *  3. Rebuild / redeploy — cards, filters, search, command palette, and
 *     `/projects/<id>` detail pages update automatically.
 */

export interface ProjectRecord {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  status: string;
  description: string;
  technologies: string[];
  highlights: string[];
  liveUrl: string;
  /** Intentionally public, sample-only login details; never use production credentials. */
  demoAccess?: { email: string; password: string };
  repoUrl: string;
  screenshotUrl: string;
  scopeNote: string;
  order: number;
  image: string;
  imageAlt: string;
  viewButtonLabel: string;
  sourceButtonLabel: string;
  gallery?: ProjectScreenshot[];
  architecture?: { label: string; detail: string }[];
}

export interface ProjectManifest {
  owner: string;
  portfolioTitle: string;
  version: number;
  projectCount: number;
  featuredCount: number;
  dataMode: string;
  projects: ProjectRecord[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project extends ProjectRecord {
  /** Convenience aliases aligned with showcase UI */
  tagline: string;
  thumbnail: string;
  screenshots: ProjectScreenshot[];
  techStack: string[];
  features: string[];
  githubUrl: string;
}

export const projectManifest = rawManifest as ProjectManifest;

export function resolveAssetUrl(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export const projects: Project[] = [...projectManifest.projects]
  .sort((a, b) => a.order - b.order)
  .map((record) => ({
    ...record,
    tagline: record.subtitle,
    thumbnail: record.image,
    screenshots: record.gallery ?? (record.image ? [
      {
        src: record.image,
        alt: record.imageAlt,
        caption: `${record.title} — public site screenshot (${record.status}).`,
      },
    ] : []),
    techStack: record.technologies,
    features: record.highlights,
    githubUrl: record.repoUrl,
  }));

export const featuredProjects: Project[] = projects.filter((p) => p.featured);
export const additionalProjects: Project[] = projects.filter((p) => !p.featured);

/* -------------------------------------------------------------------------- */
/*  Derived selectors                                                          */
/* -------------------------------------------------------------------------- */

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getAdjacentProjects(id: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return { previous: null, next: null };

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return {
    previous: projects.length > 1 ? previous : null,
    next: projects.length > 1 ? next : null,
  };
}

export function getRelatedProjects(currentId: string, limit = 3): Project[] {
  const current = getProjectById(currentId);
  if (!current) return projects.slice(0, limit);

  return projects
    .filter((p) => p.id !== currentId)
    .map((p) => {
      let score = 0;
      if (p.category === current.category) score += 3;
      if (p.featured) score += 1;
      for (const tech of p.techStack) {
        if (current.techStack.includes(tech)) score += 1;
      }
      return { project: p, score };
    })
    .sort((a, b) => b.score - a.score || a.project.order - b.project.order)
    .slice(0, limit)
    .map((entry) => entry.project);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}

export function getAllStatuses(): string[] {
  return Array.from(new Set(projects.map((p) => p.status)));
}

export function getAllTechnologies(): string[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tech of project.techStack) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tech]) => tech);
}

export function getShowcaseStats() {
  return {
    totalProjects: projects.length,
    featuredCount: featuredProjects.length,
    additionalCount: additionalProjects.length,
    techCount: getAllTechnologies().length,
  };
}
