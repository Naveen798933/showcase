import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { resolveAssetUrl, type ProjectScreenshot } from '../data/projects';

interface LightboxProps {
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ screenshots, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < screenshots.length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        onChangeIndex((activeIndex + 1) % screenshots.length);
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, screenshots.length, onClose, onChangeIndex]);

  const current = isOpen ? screenshots[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot lightbox viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-950/95 p-4 backdrop-blur-xl sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian-900/90 text-slate-200 transition hover:border-white/35 hover:text-white sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigation buttons */}
          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
                }}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-obsidian-900/90 text-white transition hover:border-white/35 hover:bg-obsidian-800 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % screenshots.length);
                }}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-obsidian-900/90 text-white transition hover:border-white/35 hover:bg-obsidian-800 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Active Image Container */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-5xl flex-col items-center gap-4"
          >
            <img
              src={resolveAssetUrl(current.src)}
              alt={current.alt}
              className="max-h-[76vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-center gap-3 text-center">
              <p className="text-sm text-slate-300">{current.caption}</p>
              {screenshots.length > 1 && (
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-xs text-slate-400">
                  {activeIndex + 1} / {screenshots.length}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
