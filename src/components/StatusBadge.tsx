import { isLiveStatus } from '../data/projectStatus';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

interface StatusStyle {
  dot: string;
  bg: string;
  text: string;
  border: string;
  pulse?: boolean;
}

function getStatusStyle(status: string): StatusStyle {
  const normalized = status.trim().toLowerCase();

  if (isLiveStatus(status)) {
    return {
      dot: 'bg-emerald-400',
      bg: 'bg-emerald-950',
      text: 'text-emerald-100',
      border: 'border-emerald-400/70',
      pulse: true,
    };
  }

  if (normalized.includes('demo')) {
    return {
      dot: 'bg-amber-400',
      bg: 'bg-amber-950',
      text: 'text-amber-100',
      border: 'border-amber-400/70',
    };
  }

  if (normalized.includes('prototype')) {
    return {
      dot: 'bg-indigo-400',
      bg: 'bg-indigo-950',
      text: 'text-indigo-100',
      border: 'border-indigo-400/70',
    };
  }

  // Frontend preview / Local editor preview / other previews
  return {
    dot: 'bg-sky-400',
    bg: 'bg-sky-950',
    text: 'text-sky-100',
    border: 'border-sky-400/70',
  };
}

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const cfg = getStatusStyle(status);
  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-semibold tracking-wide shadow-sm ${cfg.bg} ${cfg.text} ${cfg.border} ${sizeClass}`}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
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
