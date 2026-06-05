import { useThemeStore } from '@/store/themeStore';

export const useTheme = () => {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);
  const setTheme = useThemeStore((s) => s.setTheme);
  return { theme, toggle, setTheme, isDark: theme === 'dark' };
};
