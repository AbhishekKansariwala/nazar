import { Button, Icon, Tooltip, TooltipTrigger, useTheme } from '@nazar/ui';
import { Moon, Sun } from '@/components/icons';

/** One-click switch between the light and dark themes. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <TooltipTrigger delay={300}>
      <Button
        variant="quiet"
        aria-label={label}
        data-test="theme-toggle"
        onPress={() => setTheme(isDark ? 'light' : 'dark')}
      >
        <Icon>{isDark ? <Sun /> : <Moon />}</Icon>
      </Button>
      <Tooltip placement="bottom">{label}</Tooltip>
    </TooltipTrigger>
  );
}
