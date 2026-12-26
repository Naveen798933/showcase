# Vanguard — Frontend-Only Project Showcase

A recruiter-focused, 100% static project showcase website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Three.js**, and **Lucide React**.

- **Zero backend / zero database / zero CMS / zero paid APIs**
- **Single source of truth:** `src/data/projects.ts`
- **Automatic generation:** Every project object automatically renders as a card, populates search/filter facets, and generates its own detail page at `/projects/<id>` with Previous/Next navigation and related projects.

## Quick Start

```bash
npm install
npm run dev
```

## Adding a New Project

1. Drop your thumbnail / screenshots into `public/images/projects/`.
2. Open `src/data/projects.ts` and append a new `Project` object to the `projects` array:

```ts
{
  id: 'my-new-project',
  title: 'My New Project',
  tagline: 'Short pitch shown on the showcase card.',
  description: 'Detailed overview displayed on the project detail page.',
  thumbnail: 'images/projects/my-new-project.jpg',
  screenshots: [
    {
      src: 'images/projects/my-new-project.jpg',
      alt: 'My New Project main interface',
      caption: 'Primary dashboard view.',
    },
  ],
  techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  features: ['Feature one', 'Feature two'],
  category: 'Web Application',
  status: 'Live',
  liveUrl: 'https://my-new-project.vercel.app',
  githubUrl: 'https://github.com/your-username/my-new-project',
  featured: true,
  year: '2026',
}
```

3. Commit & push — your hosting provider automatically rebuilds and publishes the new project card and `/projects/my-new-project` page.

## Deployment

### Vercel
1. Import this repository in Vercel.
2. Build command: `npm run build` · Output directory: `dist`.
3. `vercel.json` is preconfigured with SPA rewrites for clean `/projects/:id` routes.

### GitHub Pages
1. Set `VITE_BASE_PATH='/<your-repo-name>/'` during the build step.
2. Upload `dist/` to GitHub Pages. `public/404.html` handles SPA fallback redirects automatically.
