import type { ProjectStatus } from '../data/projects';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<
  ProjectStatus,
  { dot: string; bg: string; text: string; border: string; pulse?: boolean }
> = {
  Live: {
    dot: 'bg-emerald-400',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    border: 'border-emerald-500/25',
    pulse: true,
  },
  'In Development': {
    dot: 'bg-amber-400',
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    border: 'border-amber-500/25',
    pulse: true,
  },
  Completed: {
    dot: 'bg-sky-400',
    bg: 'bg-sky-500/10',
    text: 'text-sky-300',
    border: 'border-sky-500/25',
  },
  Archived: {
    dot: 'bg-slate-400',
    bg: 'bg-slate-500/10',
    text: 'text-slate-300',
    border: 'border-slate-500/25',
  },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide ${cfg.bg} ${cfg.text} ${cfg.border} ${sizeClass}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        {cfg.pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${cfg.dot}`}
          />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      </span>
      {status}
    </span>
  );
}
