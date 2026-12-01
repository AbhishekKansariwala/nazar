import { Column, Icon, Row, Text } from '@nazar/ui';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useApi, useMessages } from '@/components/hooks';
import { ArrowDownRight, ArrowUpRight, Minus, Sparkles } from '@/components/icons';
import { formatLongNumber, formatShortTime } from '@/lib/format';
import { buildInsights, type Insight, type StatsTotals } from '@/lib/insights';
import styles from './InsightsCard.module.css';

const WEEK = 7 * 24 * 60 * 60 * 1000;
const THRESHOLD = 5;

interface StatsResponse extends StatsTotals {
  comparison: StatsTotals;
}

/** Rounds "now" down to the minute so the query key stays stable between renders. */
function getWindow(now = Date.now()) {
  const endAt = Math.floor(now / 60000) * 60000;
  return { startAt: endAt - WEEK, endAt };
}

export function InsightsCard({ websiteId }: { websiteId: string }) {
  const t = useTranslations('nazar');
  const { t: tr, labels } = useMessages();
  const { get, useQuery } = useApi();
  const { startAt, endAt } = useMemo(() => getWindow(), []);

  const { data, isLoading, error } = useQuery<StatsResponse>({
    queryKey: ['websites:insights', { websiteId, startAt, endAt }],
    queryFn: () => get(`/websites/${websiteId}/stats`, { startAt, endAt, compare: 'prev' }),
    enabled: !!websiteId,
  });

  const summary = useMemo(
    () => buildInsights(data, data?.comparison, { threshold: THRESHOLD, limit: 3 }),
    [data],
  );

  const metricName: Record<Insight['metric'], string> = {
    visitors: tr(labels.visitors),
    visits: tr(labels.visits),
    pageviews: tr(labels.views),
    bounceRate: tr(labels.bounceRate),
    visitDuration: tr(labels.visitDuration),
    pagesPerVisit: t('pages-per-visit'),
  };

  const formatValue = (insight: Insight) => {
    const v = insight.current;
    switch (insight.metric) {
      case 'bounceRate':
        return `${Math.round(v)}%`;
      case 'visitDuration':
        return formatShortTime(Math.max(0, Math.round(v)), ['m', 's'], ' ');
      case 'pagesPerVisit':
        return v.toFixed(1);
      default:
        return formatLongNumber(v);
    }
  };

  const sentence = (insight: Insight) => {
    const key =
      insight.direction === 'flat'
        ? 'insight-flat'
        : insight.direction === 'new'
          ? 'insight-new'
          : insight.isRate
            ? `insight-rate-${insight.direction}`
            : `insight-${insight.direction}`;

    const text = t(key, {
      metric: metricName[insight.metric],
      change: insight.change,
      current: formatValue(insight),
    });

    // Sentence case: the metric name leads the sentence.
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const allFlat = summary.hasData && !summary.headline;

  return (
    <section className={`nz-card ${styles.card}`} aria-labelledby="nz-insights-title">
      <Row alignItems="center" gap="3" className={styles.header}>
        <span className={styles.badge} aria-hidden="true">
          <Icon size="sm">
            <Sparkles />
          </Icon>
        </span>
        <Column gap="0">
          <Text weight="bold" id="nz-insights-title">
            {t('insights-title')}
          </Text>
          <Text size="sm" color="muted">
            {t('insights-subtitle')}
          </Text>
        </Column>
      </Row>

      {isLoading ? (
        <Column gap="2" aria-busy="true">
          <div className="nz-skeleton" style={{ height: 18, width: '80%' }} />
          <div className="nz-skeleton" style={{ height: 18, width: '65%' }} />
          <div className="nz-skeleton" style={{ height: 18, width: '72%' }} />
        </Column>
      ) : error ? null : !summary.hasData ? (
        <Text color="muted">{t('insights-empty')}</Text>
      ) : (
        <ul className={styles.list}>
          {allFlat && (
            <li className={styles.item} data-tone="neutral">
              <Text>{t('insights-steady', { threshold: THRESHOLD })}</Text>
            </li>
          )}
          {summary.items
            .filter(i => !allFlat || i.direction !== 'flat')
            .map(insight => (
              <li key={insight.metric} className={styles.item} data-tone={insight.tone}>
                <span className={styles.trend} aria-hidden="true">
                  <Icon size="sm">
                    {insight.direction === 'down' ? (
                      <ArrowDownRight />
                    ) : insight.direction === 'flat' ? (
                      <Minus />
                    ) : (
                      <ArrowUpRight />
                    )}
                  </Icon>
                </span>
                <Text>{sentence(insight)}</Text>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
