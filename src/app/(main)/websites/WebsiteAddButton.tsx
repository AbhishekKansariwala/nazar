import { Button, Column, Heading, Row, Text, useToast } from '@nazar/ui';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { IconLabel } from '@/components/common/IconLabel';
import { useMessages, useModified } from '@/components/hooks';
import { Plus } from '@/components/icons';
import { OnboardingIllustration } from '@/components/illustrations';
import { DialogButton } from '@/components/input/DialogButton';
import { WebsiteTrackingCode } from './[websiteId]/settings/WebsiteTrackingCode';
import { WebsiteAddForm } from './WebsiteAddForm';

export function WebsiteAddButton({ teamId, onSave }: { teamId: string; onSave?: () => void }) {
  const { t, labels, messages } = useMessages();
  const { toast } = useToast();
  const { touch } = useModified();
  const [isOpen, setIsOpen] = useState(false);
  const [createdWebsite, setCreatedWebsite] = useState<{ id: string } | null>(null);

  const handleSave = async (website: { id: string }) => {
    toast(t(messages.saved));
    touch('websites');
    onSave?.();
    // Go straight to the snippet so the new site can start sending data.
    setCreatedWebsite(website);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);

    if (!open) {
      setCreatedWebsite(null);
    }
  };

  return (
    <>
      <Button onPress={() => handleOpenChange(true)} variant="primary">
        <IconLabel icon={<Plus />} label={t(labels.addWebsite)} />
      </Button>
      <DialogButton
        title={createdWebsite ? null : t(labels.addWebsite)}
        width={createdWebsite ? '720px' : '400px'}
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
      >
        {({ close }) =>
          createdWebsite ? (
            <TrackingCodeStep
              websiteId={createdWebsite.id}
              onClose={() => handleOpenChange(false)}
            />
          ) : (
            <WebsiteAddForm
              teamId={teamId}
              onSave={handleSave}
              onClose={close}
              closeOnSave={false}
            />
          )
        }
      </DialogButton>
    </>
  );
}

function TrackingCodeStep({ websiteId, onClose }: { websiteId: string; onClose: () => void }) {
  const { t, labels } = useMessages();
  const tn = useTranslations('nazar');

  return (
    <Column gap="4" data-test="onboarding-step">
      <Row gap="5" alignItems="center" wrap="wrap">
        <div style={{ width: 220, maxWidth: '100%', flexShrink: 0 }}>
          <OnboardingIllustration />
        </div>
        <Column gap="2" style={{ flex: '1 1 260px' }}>
          <Heading size="xl">{tn('onboarding-title')}</Heading>
          <Text color="muted">{tn('onboarding-description')}</Text>
        </Column>
      </Row>
      <WebsiteTrackingCode websiteId={websiteId} showHeader={false} />
      <Row justifyContent="flex-end" paddingTop="2">
        <Button onPress={onClose}>{t(labels.close)}</Button>
      </Row>
    </Column>
  );
}
