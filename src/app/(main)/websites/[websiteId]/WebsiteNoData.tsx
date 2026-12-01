import { Column } from '@nazar/ui';
import { IllustratedEmpty } from '@/components/common/IllustratedEmpty';
import { useFilterParameters } from '@/components/hooks';
import { useWebsiteStatsQuery } from '@/components/hooks/queries/useWebsiteStatsQuery';
import { WebsiteTrackingCode } from './settings/WebsiteTrackingCode';

/**
 * Shown on the overview when the selected period has no traffic at all, with the
 * tracking snippet close at hand. Renders nothing once data exists.
 */
export function WebsiteNoData({ websiteId }: { websiteId: string }) {
  const { data, isLoading } = useWebsiteStatsQuery({ websiteId });
  const filters = useFilterParameters();
  const hasFilters = Object.values(filters || {}).some(v => v !== undefined && v !== '');

  if (isLoading || !data || hasFilters || data.pageviews > 0 || data.visitors > 0) {
    return null;
  }

  return (
    <Column className="nz-card" padding="6" gap="6" data-test="website-no-data">
      <IllustratedEmpty kind="data" />
      <Column width="100%" maxWidth="760px" style={{ alignSelf: 'center' }}>
        <WebsiteTrackingCode websiteId={websiteId} showHeader={false} />
      </Column>
    </Column>
  );
}
