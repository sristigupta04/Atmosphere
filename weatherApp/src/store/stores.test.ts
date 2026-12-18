import { beforeEach, describe, expect, it } from 'vitest';
import { useLocationsStore } from './useLocationsStore';
import { useSettingsStore } from './useSettingsStore';
import { DEFAULT_PLACE } from '@/config/constants';

const place = { id: 1, name: 'Delhi', latitude: 28.6, longitude: 77.2, country: 'India' };

beforeEach(() => {
  useLocationsStore.setState({ active: DEFAULT_PLACE, favorites: [], recent: [] });
  useSettingsStore.setState({ tempUnit: 'c', windUnit: 'kmh', timeFormat: '12', theme: 'dark', animations: true });
});

describe('locations store', () => {
  it('sets the active place and keeps a deduplicated recent list', () => {
    const store = useLocationsStore.getState();
    store.setActive(place);
    store.setActive(place);
    const state = useLocationsStore.getState();
    expect(state.active.name).toBe('Delhi');
    expect(state.recent).toHaveLength(1);
  });

  it('toggles favorites', () => {
    useLocationsStore.getState().toggleFavorite(place);
    expect(useLocationsStore.getState().favorites).toHaveLength(1);
    useLocationsStore.getState().toggleFavorite(place);
    expect(useLocationsStore.getState().favorites).toHaveLength(0);
  });
});

describe('settings store', () => {
  it('updates units and theme', () => {
    useSettingsStore.getState().setTempUnit('f');
    useSettingsStore.getState().setTheme('light');
    expect(useSettingsStore.getState().tempUnit).toBe('f');
    expect(useSettingsStore.getState().theme).toBe('light');
  });
});
