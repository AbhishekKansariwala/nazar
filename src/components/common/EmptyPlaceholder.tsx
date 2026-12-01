import { Box, Column, Icon, Text } from '@nazar/ui';
import type { ReactNode } from 'react';

export interface EmptyPlaceholderProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  /** A larger artwork shown instead of the icon. */
  illustration?: ReactNode;
  minHeight?: string;
  children?: ReactNode;
}

export function EmptyPlaceholder({
  title,
  description,
  icon,
  illustration,
  minHeight,
  children,
}: EmptyPlaceholderProps) {
  return (
    <Column
      alignItems="center"
      justifyContent="center"
      gap="5"
      height="100%"
      width="100%"
      minHeight={minHeight}
      paddingY={illustration ? '8' : undefined}
    >
      {illustration ? (
        <Box width="100%" maxWidth="280px">
          {illustration}
        </Box>
      ) : (
        icon && (
          <Icon color="muted" size="xl">
            {icon}
          </Icon>
        )
      )}
      {title && (
        <Text weight="bold" size={illustration ? 'lg' : 'base'} align="center">
          {title}
        </Text>
      )}
      {description && (
        <Box maxWidth="480px">
          <Text as="div" color="muted" align="center">
            {description}
          </Text>
        </Box>
      )}
      {children}
    </Column>
  );
}
