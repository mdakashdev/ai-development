/**
 * Each dashboard card loads on its own so one failure never blocks the page (FR-DASH-08).
 * TODO: replace the fallback with a slice of GET /dashboard/summary (or per-card endpoint).
 */
export const useDashboardCard = <T>(key: string, fallback: T) => {
  const { data, status, error, refresh } = useLazyAsyncData(`dash-${key}`, async () => fallback, { default: () => fallback });
  const state = computed<'loading' | 'error' | 'ready'>(() => (error.value ? 'error' : status.value === 'pending' ? 'loading' : 'ready'));
  return { data, state, refresh };
};
