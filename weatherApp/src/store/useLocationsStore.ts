import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_PLACE } from '@/config/constants';
import type { Place } from '@/types/weather';

interface LocationsState {
  active: Place;
  favorites: Place[];
  recent: Place[];
  setActive: (place: Place) => void;
  removeFavorite: (id: Place['id']) => void;
  toggleFavorite: (place: Place) => void;
  clearRecent: () => void;
  clearFavorites: () => void;
  resetAll: () => void;
}

const sameId = (a: Place, id: Place['id']) => a.id === id;
const MAX_RECENT = 6;

export const useLocationsStore = create<LocationsState>()(
  persist(
    (set) => ({
      active: DEFAULT_PLACE,
      favorites: [],
      recent: [],

      setActive: (place) =>
        set((state) => {
          const recent = [place, ...state.recent.filter((p) => !sameId(p, place.id))].slice(0, MAX_RECENT);
          return { active: place, recent };
        }),

      removeFavorite: (id) => set((state) => ({ favorites: state.favorites.filter((p) => !sameId(p, id)) })),

      toggleFavorite: (place) =>
        set((state) => {
          const exists = state.favorites.some((p) => sameId(p, place.id));
          if (exists) return { favorites: state.favorites.filter((p) => !sameId(p, place.id)) };
          return { favorites: [...state.favorites, place].slice(0, 12) };
        }),

      clearRecent: () => set({ recent: [] }),

      clearFavorites: () => set({ favorites: [] }),

      resetAll: () => set({ active: DEFAULT_PLACE, favorites: [], recent: [] }),
    }),
    { name: 'atmos-locations', version: 1 },
  ),
);
