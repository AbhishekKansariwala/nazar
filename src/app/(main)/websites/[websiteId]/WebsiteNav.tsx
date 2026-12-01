import { Column, Row, Text, Tooltip, TooltipTrigger } from '@nazar/ui';
import { IconLabel } from '@/components/common/IconLabel';
import Link from '@/components/common/Link';
import { useMessages, useNavigation, useWebsiteNavItems } from '@/components/hooks';
import { ArrowLeft } from '@/components/icons';

export function WebsiteNav({
  websiteId,
  isCollapsed,
  onItemClick,
}: {
  websiteId: string;
  isCollapsed?: boolean;
  onItemClick?: () => void;
}) {
  const { t, labels } = useMessages();
  const { renderUrl } = useNavigation();
  const { items, selectedKey } = useWebsiteNavItems(websiteId);

  return (
    <Column gap="2" marginTop={isCollapsed ? '2' : undefined}>
      <Link href={renderUrl('/websites', false)} role="button" onClick={onItemClick}>
        {isCollapsed ? (
          <TooltipTrigger delay={0}>
            <Row className="nz-nav-item" alignItems="center" justifyContent="center" minHeight="9">
              <IconLabel icon={<ArrowLeft />} label="" padding />
            </Row>
            <Tooltip placement="right">{t(labels.back)}</Tooltip>
          </TooltipTrigger>
        ) : (
          <Row className="nz-nav-item" alignItems="center" minHeight="9">
            <IconLabel icon={<ArrowLeft />} label={t(labels.back)} padding />
          </Row>
        )}
      </Link>
      {items.map(({ label: sectionLabel, items: sectionItems }, index) => (
        <Column key={`${sectionLabel}${index}`} gap="1" marginBottom="1">
          {!isCollapsed && (
            <Row paddingX="3" marginTop="2">
              <Text size="xs" weight="semibold" color="muted">
                {sectionLabel}
              </Text>
            </Row>
          )}
          {sectionItems.map(({ id, path, label, icon }) => {
            const isSelected = selectedKey === id;
            return (
              <Link key={id} href={path} role="button" onClick={onItemClick}>
                {isCollapsed ? (
                  <TooltipTrigger delay={0}>
                    <Row
                      className="nz-nav-item"
                      data-selected={isSelected}
                      alignItems="center"
                      justifyContent="center"
                      minHeight="9"
                    >
                      <IconLabel
                        icon={icon}
                        label=""
                        weight={isSelected ? 'semibold' : 'medium'}
                        padding
                      />
                    </Row>
                    <Tooltip placement="right">{label}</Tooltip>
                  </TooltipTrigger>
                ) : (
                  <Row
                    className="nz-nav-item"
                    data-selected={isSelected}
                    alignItems="center"
                    minHeight="9"
                  >
                    <IconLabel
                      icon={icon}
                      label={label}
                      weight={isSelected ? 'semibold' : 'medium'}
                      padding
                    />
                  </Row>
                )}
              </Link>
            );
          })}
        </Column>
      ))}
    </Column>
  );
}
