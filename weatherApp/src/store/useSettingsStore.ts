import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TemperatureUnit, ThemeMode, TimeFormat, WindUnit } from '@/lib/units';

interface SettingsState {
  tempUnit: TemperatureUnit;
  windUnit: WindUnit;
  timeFormat: TimeFormat;
  theme: ThemeMode;
  animations: boolean;
  setTempUnit: (unit: TemperatureUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
  setTimeFormat: (format: TimeFormat) => void;
  setTheme: (theme: ThemeMode) => void;
  setAnimations: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      tempUnit: 'c',
      windUnit: 'kmh',
      timeFormat: '12',
      theme: 'dark',
      animations: true,
      setTempUnit: (tempUnit) => set({ tempUnit }),
      setWindUnit: (windUnit) => set({ windUnit }),
      setTimeFormat: (timeFormat) => set({ timeFormat }),
      setTheme: (theme) => set({ theme }),
      setAnimations: (animations) => set({ animations }),
    }),
    { name: 'atmos-settings', version: 1 },
  ),
);
