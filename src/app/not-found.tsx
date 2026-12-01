'use client';
import { Column, Heading, Text } from '@nazar/ui';
import { useTranslations } from 'next-intl';
import { LinkButton } from '@/components/common/LinkButton';
import { NotFoundIllustration } from '@/components/illustrations';

export default function NotFound() {
  const t = useTranslations('nazar');

  return (
    <Column
      alignItems="center"
      justifyContent="center"
      flexGrow="1"
      minHeight="100vh"
      gap="5"
      padding="6"
      textAlign="center"
    >
      <div style={{ width: '100%', maxWidth: 420 }}>
        <NotFoundIllustration />
      </div>
      <Heading size="2xl">{t('page-not-found-title')}</Heading>
      <Text color="muted" style={{ maxWidth: 420 }}>
        {t('page-not-found-description')}
      </Text>
      <LinkButton href="/" variant="primary" size="lg">
        {t('back-home')}
      </LinkButton>
    </Column>
  );
}
