import { describe, expect, test } from 'vitest';
import {
  bounceRate,
  buildInsights,
  pagesPerVisit,
  percentChange,
  type StatsTotals,
  visitDuration,
} from './insights';

const totals = (overrides: Partial<StatsTotals> = {}): StatsTotals => ({
  pageviews: 0,
  visitors: 0,
  visits: 0,
  bounces: 0,
  totaltime: 0,
  ...overrides,
});

describe('ratio helpers', () => {
  test('bounceRate caps bounces at visits and handles zero visits', () => {
    expect(bounceRate({ visits: 10, bounces: 4 })).toBe(40);
    expect(bounceRate({ visits: 10, bounces: 50 })).toBe(100);
    expect(bounceRate({ visits: 0, bounces: 3 })).toBe(0);
  });

  test('visitDuration and pagesPerVisit divide by visits', () => {
    expect(visitDuration({ visits: 4, totaltime: 200 })).toBe(50);
    expect(pagesPerVisit({ visits: 4, pageviews: 10 })).toBe(2.5);
    expect(pagesPerVisit({ visits: 0, pageviews: 10 })).toBe(0);
  });

  test('percentChange returns Infinity when growing from zero', () => {
    expect(percentChange(150, 100)).toBe(50);
    expect(percentChange(50, 100)).toBe(-50);
    expect(percentChange(0, 0)).toBe(0);
    expect(percentChange(5, 0)).toBe(Infinity);
  });
});

describe('buildInsights', () => {
  test('reports no data when both periods are empty', () => {
    expect(buildInsights(totals(), totals())).toEqual({
      hasData: false,
      headline: null,
      items: [],
    });
    expect(buildInsights(null, undefined).hasData).toBe(false);
  });

  test('ranks the largest change first and uses it as the headline', () => {
    const summary = buildInsights(
      totals({ visitors: 200, visits: 220, pageviews: 400, bounces: 110, totaltime: 22000 }),
      totals({ visitors: 100, visits: 200, pageviews: 390, bounces: 100, totaltime: 20000 }),
    );

    expect(summary.hasData).toBe(true);
    expect(summary.headline).toMatchObject({
      metric: 'visitors',
      direction: 'up',
      tone: 'good',
      change: 100,
    });
    expect(summary.items[0].metric).toBe('visitors');
  });

  test('treats small moves as flat and keeps them after real changes', () => {
    const summary = buildInsights(
      totals({ visitors: 102, visits: 100, pageviews: 300, bounces: 50, totaltime: 6000 }),
      totals({ visitors: 100, visits: 100, pageviews: 200, bounces: 50, totaltime: 6000 }),
      { limit: 10 },
    );

    const visitors = summary.items.find(i => i.metric === 'visitors');
    expect(visitors?.direction).toBe('flat');
    expect(visitors?.tone).toBe('neutral');
    expect(summary.items[0].metric).toBe('pageviews');
    expect(summary.items.at(-1)?.direction).toBe('flat');
  });

  test('a rising bounce rate is bad news and measured in points', () => {
    const summary = buildInsights(
      totals({ visitors: 100, visits: 100, pageviews: 100, bounces: 70, totaltime: 100 }),
      totals({ visitors: 100, visits: 100, pageviews: 100, bounces: 40, totaltime: 100 }),
      { limit: 10 },
    );
    const bounce = summary.items.find(i => i.metric === 'bounceRate');

    expect(bounce).toMatchObject({ direction: 'up', tone: 'bad', isRate: true, change: 30 });
  });

  test('a falling count is reported as down with a bad tone', () => {
    const summary = buildInsights(
      totals({ visitors: 40, visits: 40, pageviews: 40 }),
      totals({ visitors: 100, visits: 100, pageviews: 100 }),
    );
    expect(summary.headline).toMatchObject({ direction: 'down', tone: 'bad', change: 60 });
  });

  test('growth from zero is flagged as new and skips ratio insights', () => {
    const summary = buildInsights(totals({ visitors: 12, visits: 15, pageviews: 30 }), totals(), {
      limit: 10,
    });

    expect(summary.headline).toMatchObject({ direction: 'new', tone: 'good' });
    expect(summary.items.map(i => i.metric)).toEqual(['visitors', 'visits', 'pageviews']);
  });

  test('respects the limit option', () => {
    const summary = buildInsights(
      totals({ visitors: 10, visits: 10, pageviews: 30, bounces: 2, totaltime: 900 }),
      totals({ visitors: 20, visits: 20, pageviews: 20, bounces: 10, totaltime: 300 }),
      { limit: 2 },
    );
    expect(summary.items).toHaveLength(2);
  });
});
