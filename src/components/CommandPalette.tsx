import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Copy,
  Check,
  FolderGit2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { projects, resolveAssetUrl } from '../data/projects';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Projects' | 'Navigation' | 'Quick Actions';
  title: string;
  subtitle: string;
  keywords: string;
  thumbnail?: string;
  badge?: string;
  action: () => void;
}

const EMAIL = 'naveenwebdeveloper30@gmail.com';

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const items = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      title: project.title,
      subtitle: project.tagline,
      keywords: [project.title, project.category, project.status, ...project.techStack]
        .join(' ')
        .toLowerCase(),
      thumbnail: project.thumbnail,
      badge: project.status,
      action: () => {
        navigate(`/projects/${project.id}`);
        onClose();
      },
    }));

    const navItems: PaletteItem[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        title: 'All Projects',
        subtitle: 'Browse the full showcase grid & filters',
        keywords: 'projects grid filter work showcase',
        action: () => {
          onClose();
          navigate('/');
          setTimeout(() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        },
      },
      {
        id: 'nav-capabilities',
        group: 'Navigation',
        title: 'Engineering Standards',
        subtitle: 'Architecture, 3D motion, performance & a11y',
        keywords: 'capabilities about skills architecture standards',
        action: () => {
          onClose();
          navigate('/');
          setTimeout(() => {
            document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Contact & Hiring',
        subtitle: 'Get in touch for engineering roles',
        keywords: 'contact email hire recruiter linkedin github',
        action: () => {
          onClose();
          navigate('/');
          setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        },
      },
    ];

    const quickItems: PaletteItem[] = [
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? `Copied ${EMAIL}!` : `Copy Email (${EMAIL})`,
        subtitle: 'Copy contact email directly to clipboard',
        keywords: 'copy email mail contact',
        action: () => {
          navigator.clipboard?.writeText(EMAIL).catch(() => {});
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'action-github',
        group: 'Quick Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/Naveen798933 — opens in new tab',
        keywords: 'github code source repositories naveen',
        action: () => {
          window.open('https://github.com/Naveen798933', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...projectItems, ...navItems, ...quickItems];
  }, [navigate, onClose, copiedEmail]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
        );
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        filteredItems[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  const groups: Array<PaletteItem['group']> = ['Projects', 'Navigation', 'Quick Actions'];

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-obsidian-950/80 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-accent-cyan" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, tech stack, or action…"
                aria-label="Search commands and projects"
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/10 bg-white/[0.04] p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div ref={listRef} className="max-h-[56vh] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-400">
                  No results for &ldquo;<span className="text-white">{query}</span>&rdquo;. Try
                  searching &ldquo;React&rdquo;, &ldquo;Three.js&rdquo;, or &ldquo;email&rdquo;.
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filteredItems.filter((item) => item.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                        {groupName}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          runningIndex += 1;
                          const itemIdx = runningIndex;
                          const isSelected = itemIdx === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              data-index={itemIdx}
                              onMouseEnter={() => setSelectedIndex(itemIdx)}
                              onClick={item.action}
                              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                                isSelected
                                  ? 'bg-accent-cyan/15 text-white ring-1 ring-inset ring-accent-cyan/30'
                                  : 'text-slate-300 hover:bg-white/[0.04]'
                              }`}
                            >
                              {item.thumbnail ? (
                                <img
                                  src={resolveAssetUrl(item.thumbnail)}
                                  alt=""
                                  className="h-9 w-14 shrink-0 rounded-md border border-white/10 object-cover"
                                />
                              ) : (
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 ${
                                    isSelected ? 'bg-accent-cyan/20 text-accent-cyan' : 'bg-white/[0.03] text-slate-400'
                                  }`}
                                >
                                  {item.id === 'action-copy-email' ? (
                                    copiedEmail ? (
                                      <Check className="h-4 w-4 text-emerald-400" />
                                    ) : (
                                      <Copy className="h-4 w-4" />
                                    )
                                  ) : item.id === 'action-github' ? (
                                    <FolderGit2 className="h-4 w-4" />
                                  ) : item.group === 'Navigation' ? (
                                    <Compass className="h-4 w-4" />
                                  ) : (
                                    <Sparkles className="h-4 w-4" />
                                  )}
                                </span>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-sm font-medium text-white">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-400 sm:inline-block">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="truncate text-xs text-slate-400">{item.subtitle}</p>
                              </div>

                              <ArrowRight
                                className={`h-4 w-4 shrink-0 transition ${
                                  isSelected ? 'translate-x-0.5 text-accent-cyan' : 'text-slate-600'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-obsidian-950/60 px-4 py-2.5 text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    ↑↓
                  </kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    ↵
                  </kbd>
                  open
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    esc
                  </kbd>
                  close
                </span>
              </div>
              <span className="font-mono text-slate-500">{filteredItems.length} items</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
