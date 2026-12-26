import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';

const navLinks = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Contact', href: '/#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleAnchorClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchJump = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const input = document.getElementById('project-search-input');
        input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => input?.focus(), 350);
      }, 120);
      return;
    }
    const input = document.getElementById('project-search-input');
    input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => input?.focus(), 350);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian-950"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-obsidian-950/80 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
            aria-label="Vanguard home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition group-hover:border-accent-cyan/40 group-hover:bg-accent-cyan/10">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-accent-cyan transition-transform duration-300 group-hover:scale-110"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 5l8 15 8-15h-3.6L12 13.4 7.6 5H4z" />
              </svg>
            </span>
            <span className="font-display text-base tracking-tight">
              Vanguard<span className="text-accent-cyan">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const hash = item.href.replace('/#', '');
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleAnchorClick(hash)}
                  className="rounded-full px-4 py-1.5 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSearchJump}
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white sm:inline-flex"
              aria-label="Jump to project search"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                /
              </kbd>
            </button>

            <a
              href="https://github.com/example"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-obsidian-950 transition hover:bg-slate-200 md:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:bg-white/[0.08] md:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[64px] z-40 border-b border-white/10 bg-obsidian-950/95 px-6 py-6 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {navLinks.map((item) => {
                const hash = item.href.replace('/#', '');
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleAnchorClick(hash)}
                    className="rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={handleSearchJump}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-base font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Search className="h-4 w-4" />
                Search projects
              </button>
              <a
                href="https://github.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-obsidian-950"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
