import { useEffect } from 'react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useMediaQuery } from './useWeather';

export function useResolvedTheme(): 'dark' | 'light' {
  const theme = useSettingsStore((s) => s.theme);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  return theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme;
}

export function useThemeEffect(): 'dark' | 'light' {
  const resolved = useResolvedTheme();
  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
  }, [resolved]);
  return resolved;
}

export function useMotionEnabled(): boolean {
  const animations = useSettingsStore((s) => s.animations);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return animations && !reduced;
}
