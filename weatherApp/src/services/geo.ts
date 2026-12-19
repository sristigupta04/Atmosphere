import { API } from '@/config/constants';
import type { Place } from '@/types/weather';
import { fetchJson } from './http';

interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

interface GeoResponse {
  results?: GeoResult[];
}

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const params = new URLSearchParams({ name: q, count: '8', language: 'en', format: 'json' });
  const data = await fetchJson<GeoResponse>(`${API.geocoding}?${params.toString()}`, { signal, timeoutMs: 9000 });

  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    latitude: r.latitude,
    longitude: r.longitude,
    country: r.country,
    countryCode: r.country_code,
    admin1: r.admin1,
    timezone: r.timezone,
  }));
}

interface ReverseResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
  countryCode?: string;
}

export async function reverseGeocode(latitude: number, longitude: number, signal?: AbortSignal): Promise<Place> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en',
  });

  try {
    const data = await fetchJson<ReverseResponse>(`${API.reverseGeocoding}?${params.toString()}`, {
      signal,
      timeoutMs: 8000,
      retries: 0,
    });
    const name = data.city || data.locality || data.principalSubdivision;
    if (!name) throw new Error('No place name');
    return {
      id: `device-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
      name,
      admin1: data.principalSubdivision,
      country: data.countryName,
      countryCode: data.countryCode,
      latitude,
      longitude,
    };
  } catch {
    // Coordinates are still valid even when the name lookup fails.
    return {
      id: `device-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
      name: 'My location',
      latitude,
      longitude,
    };
  }
}

/** Normalises a raw input such as "25.59, 85.13" into a place, or returns null. */
export function parseCoordinates(input: string): Place | null {
  const match = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(input);
  if (!match) return null;
  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
  return {
    id: `coords-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
    name: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    latitude,
    longitude,
  };
}
