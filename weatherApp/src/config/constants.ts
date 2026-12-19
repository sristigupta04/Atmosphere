import type { Place } from '@/types/weather';

export const DEFAULT_PLACE: Place = {
  id: 'default-patna',
  name: 'Patna',
  admin1: 'Bihar',
  country: 'India',
  countryCode: 'IN',
  latitude: 25.5941,
  longitude: 85.1376,
  timezone: 'Asia/Kolkata',
};

export const API = {
  forecast: 'https://api.open-meteo.com/v1/forecast',
  archive: 'https://archive-api.open-meteo.com/v1/archive',
  airQuality: 'https://air-quality-api.open-meteo.com/v1/air-quality',
  geocoding: 'https://geocoding-api.open-meteo.com/v1/search',
  reverseGeocoding: 'https://api.bigdatacloud.net/data/reverse-geocode-client',
  radar: 'https://api.rainviewer.com/public/weather-maps.json',
} as const;

export const QUERY = {
  weatherStaleMs: 5 * 60 * 1000,
  airStaleMs: 10 * 60 * 1000,
  historyStaleMs: 60 * 60 * 1000,
  radarStaleMs: 2 * 60 * 1000,
  geoStaleMs: 24 * 60 * 60 * 1000,
  staleDataMs: 15 * 60 * 1000,
} as const;

export const DATA_SOURCES = [
  { name: 'Open-Meteo', detail: 'Forecast, air quality, history and city search.' },
  { name: 'RainViewer', detail: 'Radar frames.' },
  { name: 'OpenStreetMap', detail: 'Base map tiles.' },
  { name: 'Windy', detail: 'Embedded wind, cloud and temperature maps.' },
  { name: 'BigDataCloud', detail: 'Reverse geocoding for device location.' },
];
