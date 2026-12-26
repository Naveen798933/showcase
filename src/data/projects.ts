/**
 * CENTRALIZED PROJECT REGISTRY
 * ----------------------------
 * Add a new object to the `projects` array below and it will automatically:
 *  - Appear in the showcase grid with live search & filtering
 *  - Generate its own dedicated detail page at `/projects/<id>`
 *  - Populate category, tech-stack, and status filter facets
 *  - Wire up Previous / Next navigation and related projects
 */

export type ProjectCategory =
  | 'Web Application'
  | '3D & Creative Coding'
  | 'Developer Tools'
  | 'Design Systems'
  | 'Data & Analytics'
  | 'Audio & Media';

export type ProjectStatus = 'Live' | 'In Development' | 'Completed' | 'Archived';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  /** Unique URL-safe slug used for routing (`/projects/:id`) */
  id: string;
  title: string;
  /** Concise one-line pitch shown on showcase cards */
  tagline: string;
  /** Full overview displayed on the project detail page */
  description: string;
  /** Optional engineering story / architecture context */
  architectureNote?: string;
  /** Thumbnail image path (relative to `public/` or imported asset) */
  thumbnail: string;
  /** Ordered screenshots for the detail page gallery & lightbox */
  screenshots: ProjectScreenshot[];
  /** Primary technologies used */
  techStack: string[];
  /** Key user-facing or engineering features */
  features: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  /** Deployed live URL (opens in a new tab) */
  liveUrl: string;
  /** Public GitHub repository URL (opens in a new tab) */
  githubUrl: string;
  /** Highlights the project at the top of the showcase */
  featured: boolean;
  /** Year shipped or last major release */
  year: string;
  /** Optional role description for recruiters */
  role?: string;
  /** Optional concise impact metrics shown on detail page */
  metrics?: ProjectMetric[];
}

/**
 * Helper to resolve public asset URLs cleanly for both Vercel (`/`)
 * and GitHub Pages (`/<repo-name>/`).
 */
export function resolveAssetUrl(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export const projects: Project[] = [
  {
    id: 'helios-trace',
    title: 'Helios Trace',
    tagline: 'High-frequency telemetry and distributed trace visualizer running smoothly at 60 FPS.',
    description:
      'Helios Trace is an engineering-grade observability workspace designed to inspect thousands of concurrent request spans without browser jank. Built around virtualized timeline lanes, smart aggregation heuristics, and keyboard-first navigation, it helps SRE and backend teams pinpoint latency regressions in seconds.',
    architectureNote:
      'Uses off-main-thread trace parsing via Web Workers and a canvas-accelerated flamegraph renderer to keep interaction latency under 16 ms even with 50,000+ spans loaded in memory.',
    thumbnail: 'images/projects/helios-trace.jpg',
    screenshots: [
      {
        src: 'images/projects/helios-trace.jpg',
        alt: 'Helios Trace real-time observability dashboard showing latency charts and trace waterfall',
        caption: 'Primary telemetry workspace with synchronized latency distribution and span waterfall.',
      },
      {
        src: 'images/projects/meridian-quant.jpg',
        alt: 'Analytical breakdown cards and multi-series correlation view',
        caption: 'Service percentile analytics and anomaly correlation overlay.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Web Workers', 'Canvas API', 'GSAP'],
    features: [
      'Virtualized distributed trace waterfall supporting 50k+ spans',
      'Instant keyboard command palette and span filtering',
      'P50 / P95 / P99 latency percentile breakdowns with interactive scrubbing',
      'Zero-allocation hover crosshair with sub-millisecond delta readouts',
      'Exportable shareable snapshot state encoded directly in URL parameters',
    ],
    category: 'Data & Analytics',
    status: 'Live',
    liveUrl: 'https://helios-trace.example.com',
    githubUrl: 'https://github.com/example/helios-trace',
    featured: true,
    year: '2026',
    role: 'Lead Frontend Architect',
    metrics: [
      { label: 'Frame Budget', value: '60 FPS' },
      { label: 'Max Spans', value: '50,000+' },
      { label: 'Lighthouse Perf', value: '99 / 100' },
    ],
  },
  {
    id: 'kepler-studio',
    title: 'Kepler Studio',
    tagline: 'Interactive 3D orbital physics sandbox and celestial simulation built in Three.js.',
    description:
      'Kepler Studio lets users explore realistic N-body gravitational orbits directly in the browser. It combines custom GLSL atmospheric scattering shaders, precision orbital controls, and smooth camera transitions between celestial bodies in a minimalist, distraction-free interface.',
    architectureNote:
      'Decoupled simulation stepping from React reconciliation using a fixed-timestep Verlet integrator driven inside requestAnimationFrame, exposing only throttled telemetry snapshots to the HUD.',
    thumbnail: 'images/projects/kepler-studio.jpg',
    screenshots: [
      {
        src: 'images/projects/kepler-studio.jpg',
        alt: 'Kepler Studio 3D solar system orbital simulation with glowing wireframe rings',
        caption: 'Real-time 3D orbital plane with interactive focus lock and HUD telemetry.',
      },
      {
        src: 'images/projects/prism-ide.jpg',
        alt: 'Shader editing and real-time GPU rendering pipeline view',
        caption: 'Custom GLSL shader pipeline powering volumetric atmosphere rings.',
      },
    ],
    techStack: ['Three.js', 'TypeScript', 'GLSL', 'React', 'Framer Motion', 'Tailwind CSS'],
    features: [
      'Real-time gravitational orbital mechanics with adjustable time-warp',
      'Custom GLSL atmospheric rim shaders and additive starfield particles',
      'Smooth cinematic camera lock-on transitions between planetary bodies',
      'Procedural orbital trajectory ribbons with fade-out tails',
      'Adaptive pixel ratio scaling and reduced-motion accessibility fallback',
    ],
    category: '3D & Creative Coding',
    status: 'Live',
    liveUrl: 'https://kepler-studio.example.com',
    githubUrl: 'https://github.com/example/kepler-studio',
    featured: true,
    year: '2026',
    role: 'Creative Engineer',
    metrics: [
      { label: 'Draw Calls', value: '< 28' },
      { label: 'Shader Passes', value: '3 Custom' },
      { label: 'Bundle (gz)', value: '184 KB' },
    ],
  },
  {
    id: 'prism-ide',
    title: 'Prism IDE',
    tagline: 'Split-pane browser shader workbench with live GLSL compilation and instant visual feedback.',
    description:
      'Prism IDE brings the tactile speed of a native developer tool to creative coding. Write fragment and vertex shaders alongside real-time 3D previews, inline compiler diagnostics, uniform sliders auto-generated from comments, and one-click snippet exports.',
    architectureNote:
      'Compiled shader programs are hot-swapped atomically only after passing WebGL validation so syntax errors never crash or blank the live canvas preview.',
    thumbnail: 'images/projects/prism-ide.jpg',
    screenshots: [
      {
        src: 'images/projects/prism-ide.jpg',
        alt: 'Prism IDE split-pane shader editor with TypeScript/GLSL code and glowing 3D mesh',
        caption: 'Side-by-side GLSL editing with instant iridescent mesh preview.',
      },
      {
        src: 'images/projects/kepler-studio.jpg',
        alt: 'Orbital scene rendered using exported shader modules',
        caption: 'Exported shader uniforms integrated into an interactive scene.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Three.js', 'WebGL2', 'CodeMirror', 'Vite'],
    features: [
      'Hot-swapping GLSL compiler with line-accurate inline error annotations',
      'Automatic UI slider generation from shader uniform annotations',
      'Built-in preset library covering raymarching, noise, and PBR lighting',
      'Shareable shader snapshots with zero backend storage via URL hash compression',
      'Keyboard-first split-pane resizing and full-screen canvas inspection mode',
    ],
    category: 'Developer Tools',
    status: 'Live',
    liveUrl: 'https://prism-ide.example.com',
    githubUrl: 'https://github.com/example/prism-ide',
    featured: true,
    year: '2025',
    role: 'Creator & Sole Developer',
    metrics: [
      { label: 'Compile Feedback', value: '< 12 ms' },
      { label: 'Built-in Presets', value: '24' },
      { label: 'GitHub Stars', value: '1.4k' },
    ],
  },
  {
    id: 'aether-ui',
    title: 'Aether UI',
    tagline: 'Accessible, token-driven React component system with interactive live playground.',
    description:
      'Aether UI is a production-ready component library crafted for dark-mode SaaS applications. Every primitive adheres strictly to WAI-ARIA authoring practices, ships with zero runtime CSS overhead, and includes interactive state matrices and copy-ready TypeScript snippets.',
    architectureNote:
      'Built on composable headless primitives with strict semantic CSS custom properties so product teams can rebrand entire themes in under ten lines of CSS.',
    thumbnail: 'images/projects/aether-ui.jpg',
    screenshots: [
      {
        src: 'images/projects/aether-ui.jpg',
        alt: 'Aether UI design system workbench showing dark-mode components and color tokens',
        caption: 'Token swatch explorer alongside interactive component primitives.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix Primitives', 'Vitest'],
    features: [
      '42+ accessible UI primitives tested across keyboard and screen-reader flows',
      'Semantic design token architecture with automatic contrast ratio checks',
      'Interactive prop playground with live code copying',
      'Tree-shakable ESM exports with zero unnecessary runtime dependencies',
      'Automated visual regression snapshots in CI pipeline',
    ],
    category: 'Design Systems',
    status: 'Completed',
    liveUrl: 'https://aether-ui.example.com',
    githubUrl: 'https://github.com/example/aether-ui',
    featured: false,
    year: '2025',
    role: 'Design Systems Engineer',
    metrics: [
      { label: 'Components', value: '42+' },
      { label: 'A11y Score', value: '100%' },
      { label: 'Test Coverage', value: '94%' },
    ],
  },
  {
    id: 'meridian-quant',
    title: 'Meridian Quant',
    tagline: 'Client-side portfolio risk analytics and correlation heatmap explorer.',
    description:
      'Meridian Quant transforms complex portfolio return series into crisp, executive-ready visualizations. It calculates Sharpe ratios, maximum drawdowns, Value-at-Risk (VaR), and rolling asset correlations entirely in the browser with instant scenario stress testing.',
    architectureNote:
      'All statistical computations are implemented in pure, strongly-typed TypeScript modules with memoized selector pipelines to keep slider interactions completely instantaneous.',
    thumbnail: 'images/projects/meridian-quant.jpg',
    screenshots: [
      {
        src: 'images/projects/meridian-quant.jpg',
        alt: 'Meridian Quant financial analytics dashboard with emerald charts and correlation matrix',
        caption: 'Executive risk dashboard with multi-asset correlation heatmap.',
      },
      {
        src: 'images/projects/helios-trace.jpg',
        alt: 'High-density time-series view and performance distribution',
        caption: 'Historical drawdown analysis and latency-free time range scrubbing.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'D3.js', 'GSAP', 'Vite'],
    features: [
      'Interactive correlation matrix heatmap with hover pair comparison',
      'Client-side Monte Carlo return simulations (1,000+ paths)',
      'Instant portfolio rebalancing sliders with real-time risk metrics',
      'CSV import/export for analyzing custom local portfolios privately',
      'Responsive tabular layouts optimized for both wide monitors and tablets',
    ],
    category: 'Data & Analytics',
    status: 'In Development',
    liveUrl: 'https://meridian-quant.example.com',
    githubUrl: 'https://github.com/example/meridian-quant',
    featured: false,
    year: '2026',
    role: 'Frontend Engineer',
    metrics: [
      { label: 'Sim Paths', value: '1,000+' },
      { label: 'Recalc Time', value: '< 8 ms' },
      { label: 'Zero Backend', value: '100% Local' },
    ],
  },
  {
    id: 'kinetix-audio',
    title: 'Kinetix Audio',
    tagline: 'Spatial Web Audio polyphonic synthesizer and circular step sequencer.',
    description:
      'Kinetix Audio reimagines beat sequencing as a tactile, circular visual instrument in the browser. Powered by the native Web Audio API, it delivers sample-accurate scheduling, real-time FFT spectrum analysis, and stereo panning controls with hardware-inspired aesthetics.',
    architectureNote:
      'Implements a lookahead scheduler pattern pairing Web Audio clock precision with a decoupled requestAnimationFrame visualizer ring to eliminate drift across background tabs.',
    thumbnail: 'images/projects/kinetix-audio.jpg',
    screenshots: [
      {
        src: 'images/projects/kinetix-audio.jpg',
        alt: 'Kinetix Audio circular harmonic sequencer and waveform synthesizer interface',
        caption: 'Circular polyrhythmic sequencer with live FFT waveform visualization.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Web Audio API', 'Framer Motion', 'Canvas API', 'Tailwind CSS'],
    features: [
      'Sample-accurate lookahead sequencer with polyrhythmic step rings',
      'Dual-oscillator subtractive synth engine with resonant filter envelope',
      'Real-time FFT audio spectrum and oscilloscope waveform display',
      'Built-in preset bank with instant JSON pattern sharing',
      'Full keyboard playability supporting two octaves of live notes',
    ],
    category: 'Audio & Media',
    status: 'Completed',
    liveUrl: 'https://kinetix-audio.example.com',
    githubUrl: 'https://github.com/example/kinetix-audio',
    featured: false,
    year: '2025',
    role: 'Creative Technologist',
    metrics: [
      { label: 'Audio Latency', value: '< 10 ms' },
      { label: 'Polyphony', value: '8 Voices' },
      { label: 'External APIs', value: 'None' },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Derived selectors — keep components decoupled from raw array structures   */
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
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.project);
}

export function getAllCategories(): ProjectCategory[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}

export function getAllStatuses(): ProjectStatus[] {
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
  const liveCount = projects.filter((p) => p.status === 'Live').length;
  const featuredCount = projects.filter((p) => p.featured).length;
  const techCount = getAllTechnologies().length;
  return {
    totalProjects: projects.length,
    liveCount,
    featuredCount,
    techCount,
  };
}
