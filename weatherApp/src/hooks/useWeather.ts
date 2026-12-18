import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY } from '@/config/constants';
import { getAirQuality, getForecast, getHistory, getRadar } from '@/services/weather';
import { useLocationsStore } from '@/store/useLocationsStore';
import type { Place } from '@/types/weather';

function coordKey(latitude: number, longitude: number): string {
  return `${latitude.toFixed(3)},${longitude.toFixed(3)}`;
}

export function useActivePlace(): Place {
  return useLocationsStore((s) => s.active);
}

export function useWeather(place?: Pick<Place, 'latitude' | 'longitude'>) {
  const active = useActivePlace();
  const target = place ?? active;
  return useQuery({
    queryKey: ['weather', coordKey(target.latitude, target.longitude)],
    queryFn: ({ signal }) => getForecast(target.latitude, target.longitude, signal),
    staleTime: QUERY.weatherStaleMs,
    gcTime: 30 * 60 * 1000,
    retry: 1,
  });
}

export function useActiveWeather() {
  const place = useActivePlace();
  const query = useWeather(place);
  return { place, ...query };
}

export function useAirQuality(place?: Pick<Place, 'latitude' | 'longitude'>, enabled = true) {
  const active = useActivePlace();
  const target = place ?? active;
  return useQuery({
    queryKey: ['air', coordKey(target.latitude, target.longitude)],
    queryFn: ({ signal }) => getAirQuality(target.latitude, target.longitude, signal),
    staleTime: QUERY.airStaleMs,
    retry: 1,
    enabled,
  });
}

export function useHistory(place?: Pick<Place, 'latitude' | 'longitude'>, enabled = true) {
  const active = useActivePlace();
  const target = place ?? active;
  return useQuery({
    queryKey: ['history', coordKey(target.latitude, target.longitude)],
    queryFn: ({ signal }) => getHistory(target.latitude, target.longitude, 30, signal),
    staleTime: QUERY.historyStaleMs,
    retry: 1,
    enabled,
  });
}

export function useRadar() {
  return useQuery({
    queryKey: ['radar'],
    queryFn: ({ signal }) => getRadar(signal),
    staleTime: QUERY.radarStaleMs,
    retry: 1,
  });
}

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false));
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
