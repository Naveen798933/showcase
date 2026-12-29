import { DemoCredentials } from '../components/DemoCredentials';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Expand,
  Github,
  Info,
  Layers,
  Share2,
  Star,
} from 'lucide-react';
import {
  getAdjacentProjects,
  getProjectById,
  getRelatedProjects,
  resolveAssetUrl,
} from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { StatusBadge } from '../components/StatusBadge';
import { Lightbox } from '../components/Lightbox';
import { ProjectCard } from '../components/ProjectCard';
import { NotFoundPage } from './NotFoundPage';

const highlightTones = [
  'bg-accent-violet text-white',
  'bg-accent-coral text-obsidian-950',
  'bg-accent-cyan text-obsidian-950',
  'bg-[#F6F2EA] text-obsidian-950',
];

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = id ? getProjectById(id) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setLightboxIndex(null);
  }, [id]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  useDocumentTitle({
    title: project
      ? `${project.title} — Kota Naveen`
      : 'Project Not Found — Kota Naveen',
    description: project?.subtitle ?? 'The requested project could not be found.',
  });

  if (!project) {
    return (
      <NotFoundPage
        title="Project Not Found"
        message={`We couldn't find a project with ID "${id ?? ''}". It may have been renamed or removed from src/data/projects.json.`}
      />
    );
  }

  const { previous, next } = getAdjacentProjects(project.id);
  const related = getRelatedProjects(project.id, 3);
  const galleryScreenshots = project.screenshots;

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative pb-24 pt-28 sm:pt-36"
    >
      <div className="aurora !h-[640px]" aria-hidden="true"><i /><i /><i /></div>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to all projects
        </Link>

        {/* Project Hero Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status={project.status} size="md" />
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
              {project.category}
            </span>
            <span className="font-mono text-xs text-slate-400">
              #{String(project.order).padStart(2, '0')}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 text-xs font-medium text-accent-cyan">
                <Star className="h-3 w-3 fill-accent-cyan" />
                Featured Project
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            {project.subtitle}
          </p>

          {/* Primary External Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {project.liveUrl && (<a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent-cyan px-6 py-3 text-sm font-semibold text-obsidian-950 transition hover:brightness-110"
            >
              {project.viewButtonLabel || 'View Project'}
              <ArrowUpRight className="h-4 w-4" />
            </a>)}
            {project.repoUrl && (<a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Github className="h-4 w-4" />
              {project.sourceButtonLabel || 'GitHub'}
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>)}
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Share
                </>
              )}
            </button>
          </div>
        </header>

        {project.demoAccess && <DemoCredentials {...project.demoAccess} />}
        {/* Actual Website Screenshot */}
        {galleryScreenshots.length > 0 && <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="group relative mt-12 block w-full overflow-hidden rounded-3xl bg-gradient-to-br from-accent-violet via-accent-pink to-accent-coral p-2 text-left shadow-2xl sm:p-4"
          aria-label={`Inspect ${project.title} screenshot in fullscreen lightbox`}
        >
          <img
            src={resolveAssetUrl(project.thumbnail)}
            alt={project.imageAlt}
            className="aspect-[16/10] w-full rounded-2xl bg-obsidian-950 object-contain"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-obsidian-950/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition group-hover:bg-accent-cyan group-hover:text-obsidian-950">
            <Expand className="h-3.5 w-3.5" />
            Expand Screenshot
          </span>
        </button>}
        {galleryScreenshots.length > 1 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-white">Project screenshots</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryScreenshots.map((shot, index) => (
                <button key={shot.src} type="button" onClick={() => setLightboxIndex(index)}
                  className="glass-card overflow-hidden rounded-2xl text-left transition hover:border-accent-cyan/50">
                  <img src={resolveAssetUrl(shot.src)} alt={shot.alt} loading="lazy" decoding="async"
                    className="aspect-[16/10] w-full bg-obsidian-950 object-contain" />
                  <span className="block p-4 text-sm text-slate-300">{shot.caption}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Main Content Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Narrative Column */}
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-display text-3xl font-bold text-white">What it is</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{project.description}</p>
            </section>

            {project.architecture && (
              <section>
                <h2 className="font-display text-3xl font-bold text-white">System architecture</h2>
                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((step, index) => (
                    <li key={step.label} className="glass-card rounded-2xl p-5">
                      <p className="font-mono text-xs text-accent-cyan">Stage {index + 1}</p>
                      <h3 className="mt-2 font-semibold text-white">{step.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Honest Scope & Verification Note */}
            <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-6">
              <div className="flex items-center gap-2.5 text-amber-300">
                <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-amber-200">
                  Scope &amp; Verification Note
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-amber-100/90">
                {project.scopeNote}
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl font-bold text-white">What was built</h2>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.highlights.map((highlight, index) => (
                  <motion.li
                    key={highlight}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                    className={`rounded-3xl p-6 text-sm font-medium leading-relaxed ${highlightTones[index % highlightTones.length]}`}
                  >
                    <span className="mb-4 block font-display text-3xl font-extrabold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {highlight}
                  </motion.li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right Sticky Sidebar Metadata */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Layers className="h-4 w-4 text-accent-cyan" />
                  Technology Stack
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-white">Project Snapshot</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-slate-400">Status</dt>
                    <dd className="text-right font-medium text-white">{project.status}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-slate-400">Category</dt>
                    <dd className="text-right font-medium text-white">{project.category}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Selection</dt>
                    <dd className="text-right font-medium text-white">
                      {project.featured ? 'Featured' : 'Additional'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-white/[0.06] pt-5">
                  {!project.liveUrl && !project.repoUrl && <p className="text-sm text-slate-400">Public demo and source links not available.</p>}
                  {project.liveUrl && (<a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-accent-cyan px-4 py-2.5 text-xs font-semibold text-obsidian-950 transition hover:brightness-110"
                  >
                    {project.viewButtonLabel || 'View Project'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>)}
                  {project.repoUrl && (<a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {project.sourceButtonLabel || 'GitHub'}
                  </a>)}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        {(previous || next) && (
          <nav
            aria-label="Project pagination"
            className="mt-20 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                to={`/projects/${previous.id}`}
                className="glass-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition hover:border-white/25"
              >
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    Previous Project
                  </p>
                  <p className="mt-1.5 truncate font-display text-lg font-semibold text-white group-hover:text-accent-cyan">
                    {previous.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                to={`/projects/${next.id}`}
                className="glass-card group flex items-center justify-end gap-4 rounded-2xl p-6 text-right transition hover:border-white/25"
              >
                <div className="min-w-0">
                  <p className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Next Project
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </p>
                  <p className="mt-1.5 truncate font-display text-lg font-semibold text-white group-hover:text-accent-cyan">
                    {next.title}
                  </p>
                </div>
              </Link>
            )}
          </nav>
        )}

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-white/[0.08] pt-14">
            <h2 className="font-display text-2xl font-semibold text-white">More Projects</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item, idx) => (
                <ProjectCard key={item.id} project={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Accessible Lightbox Viewer */}
      <Lightbox
        screenshots={galleryScreenshots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </motion.article>
  );
}
