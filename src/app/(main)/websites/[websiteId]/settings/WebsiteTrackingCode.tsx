import { Column, Label, Row, Tab, TabList, TabPanel, Tabs, Text } from '@nazar/ui';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { SnippetCopyButton } from '@/components/common/SnippetCopyButton';
import { useConfig, useMessages } from '@/components/hooks';
import { getTrackerScriptUrl, getTrackingSnippets } from '@/lib/snippets';
import styles from './WebsiteTrackingCode.module.css';

export function WebsiteTrackingCode({
  websiteId,
  hostUrl,
  showHeader = true,
}: {
  websiteId: string;
  hostUrl?: string;
  showHeader?: boolean;
}) {
  const { t, messages, labels } = useMessages();
  const tn = useTranslations('nazar');
  const config = useConfig();

  const scriptUrl = useMemo(() => {
    if (config?.cloudMode && process.env.cloudUrl) {
      return getTrackerScriptUrl({
        origin: process.env.cloudUrl,
        scriptName: config?.trackerScriptName,
      });
    }

    return getTrackerScriptUrl({
      origin: hostUrl || (typeof window !== 'undefined' ? window.location.origin : ''),
      basePath: process.env.basePath || '',
      scriptName: config?.trackerScriptName,
    });
  }, [config?.cloudMode, config?.trackerScriptName, hostUrl]);

  const snippets = useMemo(
    () => getTrackingSnippets({ scriptUrl, websiteId }),
    [scriptUrl, websiteId],
  );

  return (
    <Column gap>
      {showHeader && <Label>{t(labels.trackingCode)}</Label>}
      <Text color="muted">{t(messages.trackingCode)}</Text>
      <Tabs defaultSelectedKey="html">
        <TabList aria-label={t(labels.trackingCode)}>
          {snippets.map(({ framework, title }) => (
            <Tab key={framework} id={framework}>
              {title}
            </Tab>
          ))}
        </TabList>
        {snippets.map(({ framework, title, hint, code }) => (
          <TabPanel key={framework} id={framework}>
            <div className={styles.snippet} data-test={`snippet-${framework}`}>
              <Row className={styles.toolbar} justifyContent="space-between" alignItems="center">
                <Text size="sm" color="muted">
                  {tn('snippet-where', { location: hint })}
                </Text>
                <SnippetCopyButton
                  value={code}
                  label={tn('copy')}
                  copiedLabel={tn('copied')}
                  ariaLabel={`${tn('copy')} ${title}`}
                />
              </Row>
              <pre className={styles.code}>
                <code>{code}</code>
              </pre>
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </Column>
  );
}
