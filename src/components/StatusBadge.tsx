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
  const normalized = status.toLowerCase();

  if (
    normalized.includes('live platform') ||
    normalized.includes('live website') ||
    normalized.includes('live dashboard')
  ) {
    return {
      dot: 'bg-emerald-400',
      bg: 'bg-emerald-500/15',
      text: 'text-emerald-200',
      border: 'border-emerald-400/35',
      pulse: true,
    };
  }

  if (normalized.includes('demo')) {
    return {
      dot: 'bg-amber-400',
      bg: 'bg-amber-500/15',
      text: 'text-amber-200',
      border: 'border-amber-400/35',
    };
  }

  if (normalized.includes('prototype')) {
    return {
      dot: 'bg-indigo-400',
      bg: 'bg-indigo-500/15',
      text: 'text-indigo-200',
      border: 'border-indigo-400/35',
    };
  }

  // Frontend preview / Local editor preview / other previews
  return {
    dot: 'bg-sky-400',
    bg: 'bg-sky-500/15',
    text: 'text-sky-200',
    border: 'border-sky-400/35',
  };
}

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const cfg = getStatusStyle(status);
  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-medium tracking-wide backdrop-blur-md ${cfg.bg} ${cfg.text} ${cfg.border} ${sizeClass}`}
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
