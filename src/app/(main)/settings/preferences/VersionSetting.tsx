'use client';

import { Text } from '@nazar/ui';
import { CURRENT_VERSION } from '@/lib/constants';

export function VersionSetting() {
  return <Text>{CURRENT_VERSION}</Text>;
}
