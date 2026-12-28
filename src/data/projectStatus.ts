/** Live-first grouping reflects the recorded deployment scope, not a runtime health check. */
const liveStatuses = new Set([
  'live',
  'live platform',
  'live website',
  'live dashboard',
  'live storefront',
  'live service',
  'live beta',
]);

export function isLiveStatus(status: string): boolean {
  return liveStatuses.has(status.trim().toLowerCase());
}

export function compareLiveFirst(
  a: { status: string; order: number },
  b: { status: string; order: number },
): number {
  return Number(isLiveStatus(b.status)) - Number(isLiveStatus(a.status)) || a.order - b.order;
}
