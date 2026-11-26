// Vercel Web Analytics ka official read API. Token sirf server par rehta hai.
// Docs: https://vercel.com/docs/analytics/web-analytics-api
const BASE = 'https://api.vercel.com/v1/query/web-analytics/visits';

export function missingSettings() {
  return ['VERCEL_ACCESS_TOKEN', 'VERCEL_PROJECT_ID'].filter((name) => !process.env[name]);
}

async function query(path, params) {
  const search = new URLSearchParams({ projectId: process.env.VERCEL_PROJECT_ID, ...params });
  if (process.env.VERCEL_TEAM_ID) search.set('teamId', process.env.VERCEL_TEAM_ID);

  const res = await fetch(`${BASE}/${path}?${search}`, {
    headers: { Authorization: `Bearer ${process.env.VERCEL_ACCESS_TOKEN}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error?.message || `Vercel API error (${res.status})`);
  return body.data;
}

export const getTotals = (range) => query('count', range);
export const getBreakdown = (range, by, limit = 10) => query('aggregate', { ...range, by, limit: String(limit) });
