/**
 * Plain-language "what changed" summaries for a website, computed locally from
 * two stats snapshots (the current period and the one before it). No external
 * services or models are involved: this is ordinary arithmetic plus a few rules.
 */

export interface StatsTotals {
  pageviews: number;
  visitors: number;
  visits: number;
  bounces: number;
  totaltime: number;
}

export type InsightMetric =
  | 'visitors'
  | 'visits'
  | 'pageviews'
  | 'bounceRate'
  | 'visitDuration'
  | 'pagesPerVisit';

export type InsightDirection = 'up' | 'down' | 'flat' | 'new';
export type InsightTone = 'good' | 'bad' | 'neutral';

export interface Insight {
  metric: InsightMetric;
  direction: InsightDirection;
  tone: InsightTone;
  /** Relative change in percent for counts, or percentage points for rates. Always >= 0. */
  change: number;
  /** True when `change` is expressed in percentage points rather than percent. */
  isRate: boolean;
  current: number;
  previous: number;
}

export interface InsightSummary {
  hasData: boolean;
  headline: Insight | null;
  items: Insight[];
}

export interface InsightOptions {
  /** Changes smaller than this (percent, or points for rates) count as "flat". */
  threshold?: number;
  /** Maximum number of items to return. */
  limit?: number;
}

const COUNT_METRICS: InsightMetric[] = ['visitors', 'visits', 'pageviews'];

/** Metrics where an increase is bad news. */
const INVERTED: InsightMetric[] = ['bounceRate'];

const safe = (n: unknown) => (Number.isFinite(Number(n)) ? Number(n) : 0);

export function bounceRate({ visits, bounces }: Pick<StatsTotals, 'visits' | 'bounces'>) {
  const v = safe(visits);
  return v > 0 ? (Math.min(v, safe(bounces)) / v) * 100 : 0;
}

export function visitDuration({ visits, totaltime }: Pick<StatsTotals, 'visits' | 'totaltime'>) {
  const v = safe(visits);
  return v > 0 ? safe(totaltime) / v : 0;
}

export function pagesPerVisit({ visits, pageviews }: Pick<StatsTotals, 'visits' | 'pageviews'>) {
  const v = safe(visits);
  return v > 0 ? safe(pageviews) / v : 0;
}

export function percentChange(current: number, previous: number) {
  const c = safe(current);
  const p = safe(previous);
  if (p === 0) return c === 0 ? 0 : Infinity;
  return ((c - p) / p) * 100;
}

function toneFor(metric: InsightMetric, direction: InsightDirection): InsightTone {
  if (direction === 'flat') return 'neutral';
  const isUp = direction === 'up' || direction === 'new';
  const inverted = INVERTED.includes(metric);
  return isUp !== inverted ? 'good' : 'bad';
}

function makeInsight(
  metric: InsightMetric,
  current: number,
  previous: number,
  isRate: boolean,
  threshold: number,
): Insight {
  let direction: InsightDirection;
  let change: number;

  if (isRate) {
    const diff = current - previous;
    change = Math.abs(diff);
    direction = change < threshold ? 'flat' : diff > 0 ? 'up' : 'down';
  } else {
    const pct = percentChange(current, previous);
    if (pct === Infinity) {
      direction = 'new';
      change = 100;
    } else {
      change = Math.abs(pct);
      direction = change < threshold ? 'flat' : pct > 0 ? 'up' : 'down';
    }
  }

  return {
    metric,
    direction,
    tone: toneFor(metric, direction),
    change: Math.round(change),
    isRate,
    current,
    previous,
  };
}

export function buildInsights(
  current: StatsTotals | null | undefined,
  previous: StatsTotals | null | undefined,
  { threshold = 5, limit = 4 }: InsightOptions = {},
): InsightSummary {
  const cur = current ?? ({} as StatsTotals);
  const prev = previous ?? ({} as StatsTotals);

  const hasData = safe(cur.visits) > 0 || safe(cur.pageviews) > 0 || safe(prev.visits) > 0;

  if (!hasData) {
    return { hasData: false, headline: null, items: [] };
  }

  const insights: Insight[] = COUNT_METRICS.map(metric =>
    makeInsight(metric, safe(cur[metric]), safe(prev[metric]), false, threshold),
  );

  // Ratios only mean something when both periods had visits.
  if (safe(cur.visits) > 0 && safe(prev.visits) > 0) {
    insights.push(makeInsight('bounceRate', bounceRate(cur), bounceRate(prev), true, threshold));
    insights.push(
      makeInsight('visitDuration', visitDuration(cur), visitDuration(prev), false, threshold),
    );
    insights.push(
      makeInsight('pagesPerVisit', pagesPerVisit(cur), pagesPerVisit(prev), false, threshold),
    );
  }

  // Most significant first; flat changes sink to the bottom, ties keep metric order.
  const ranked = insights
    .map((insight, index) => ({ insight, index }))
    .sort((a, b) => {
      const af = a.insight.direction === 'flat' ? 1 : 0;
      const bf = b.insight.direction === 'flat' ? 1 : 0;
      if (af !== bf) return af - bf;
      if (b.insight.change !== a.insight.change) return b.insight.change - a.insight.change;
      return a.index - b.index;
    })
    .map(({ insight }) => insight);

  const items = ranked.slice(0, limit);
  const headline = items.find(i => i.direction !== 'flat') ?? null;

  return { hasData: true, headline, items };
}
