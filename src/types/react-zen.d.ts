import { ReactNode } from 'react';
import '@nazar/ui';

declare module '@nazar/ui' {
  interface SelectProps {
    children?: ReactNode;
  }

  interface TooltipProps {
    children?: ReactNode;
  }
}
