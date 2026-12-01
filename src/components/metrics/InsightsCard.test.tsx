import { useQuery } from '@tanstack/react-query';
import { expect, test, vi } from 'vitest';
import { render, screen } from '@/test/render';
import { InsightsCard } from './InsightsCard';

const get = vi.fn();

vi.mock('@/components/hooks', async importOriginal => {
  const actual = await importOriginal<typeof import('@/components/hooks')>();
  return { ...actual, useApi: () => ({ get, useQuery }) };
});

const zero = { pageviews: 0, visitors: 0, visits: 0, bounces: 0, totaltime: 0 };

test('summarises the week in plain language, biggest change first', async () => {
  get.mockResolvedValue({
    pageviews: 900,
    visitors: 300,
    visits: 320,
    bounces: 160,
    totaltime: 32000,
    comparison: { pageviews: 600, visitors: 150, visits: 300, bounces: 150, totaltime: 30000 },
  });

  render(<InsightsCard websiteId="site-1" />);

  expect(screen.getByText('Insights')).toBeInTheDocument();
  const items = await screen.findAllByRole('listitem');
  expect(items[0]).toHaveTextContent('Visitors rose 100% to 300.');
  expect(screen.getByText('Views rose 50% to 900.')).toBeInTheDocument();

  const [, params] = get.mock.calls[0];
  expect(params.compare).toBe('prev');
  expect(params.endAt - params.startAt).toBe(7 * 24 * 60 * 60 * 1000);
});

test('says so when there is no traffic yet', async () => {
  get.mockResolvedValue({ ...zero, comparison: zero });

  render(<InsightsCard websiteId="site-1" />);

  expect(await screen.findByText(/Not enough traffic yet to spot a trend/)).toBeInTheDocument();
});

test('calls out a steady week when nothing moved', async () => {
  const same = { pageviews: 100, visitors: 50, visits: 60, bounces: 30, totaltime: 6000 };
  get.mockResolvedValue({ ...same, comparison: same });

  render(<InsightsCard websiteId="site-1" />);

  expect(
    await screen.findByText('A steady week: no metric moved by more than 5%.'),
  ).toBeInTheDocument();
});
