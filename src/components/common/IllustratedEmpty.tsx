import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { EmptyPlaceholder } from '@/components/common/EmptyPlaceholder';
import {
  NoDataIllustration,
  NoReportsIllustration,
  NoWebsitesIllustration,
} from '@/components/illustrations';

const ILLUSTRATIONS = {
  websites: NoWebsitesIllustration,
  data: NoDataIllustration,
  reports: NoReportsIllustration,
};

export interface IllustratedEmptyProps {
  kind: keyof typeof ILLUSTRATIONS;
  title?: string;
  description?: string;
  children?: ReactNode;
}

/** Empty state with one of Nazar's illustrations and friendly default copy. */
export function IllustratedEmpty({ kind, title, description, children }: IllustratedEmptyProps) {
  const t = useTranslations('nazar');
  const Illustration = ILLUSTRATIONS[kind];
  const defaults = {
    websites: ['no-websites-title', 'no-websites-description'],
    data: ['no-data-title', 'no-data-description'],
    reports: ['no-reports-title', 'no-reports-description'],
  }[kind];

  return (
    <EmptyPlaceholder
      illustration={<Illustration />}
      title={title ?? t(defaults[0])}
      description={description ?? t(defaults[1])}
    >
      {children}
    </EmptyPlaceholder>
  );
}
