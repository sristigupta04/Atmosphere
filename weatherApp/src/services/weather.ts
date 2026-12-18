import { API } from '@/config/constants';
import type {
  AirQualityData,
  AirReading,
  DailyPoint,
  HistoryData,
  HourlyPoint,
  RadarData,
  WeatherData,
} from '@/types/weather';
import { fetchJson } from './http';

type Num = number | null | undefined;

interface RawForecast {
  timezone?: string;
  timezone_abbreviation?: string;
  utc_offset_seconds?: number;
  current?: Record<string, Num | string>;
  hourly?: Record<string, (number | null)[] | string[]>;
  daily?: Record<string, (number | null)[] | string[]>;
}

function numArray(record: Record<string, unknown> | undefined, key: string): (number | null)[] {
  const value = record?.[key];
  return Array.isArray(value) ? (value as (number | null)[]) : [];
}

function strArray(record: Record<string, unknown> | undefined, key: string): string[] {
  const value = record?.[key];
  return Array.isArray(value) ? (value as string[]) : [];
}

function at<T>(arr: T[], index: number): T | null {
  return index >= 0 && index < arr.length ? arr[index] : null;
}

function toNumber(value: Num | string | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

const HOURLY_VARS = [
  'temperature_2m',
  'apparent_temperature',
  'relative_humidity_2m',
  'precipitation_probability',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'wind_speed_10m',
  'wind_direction_10m',
  'wind_gusts_10m',
  'uv_index',
  'visibility',
];

const DAILY_VARS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'apparent_temperature_max',
  'apparent_temperature_min',
  'sunrise',
  'sunset',
  'precipitation_sum',
  'precipitation_probability_max',
  'wind_speed_10m_max',
  'wind_direction_10m_dominant',
  'uv_index_max',
];

const CURRENT_VARS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'pressure_msl',
  'wind_speed_10m',
  'wind_direction_10m',
  'wind_gusts_10m',
  'dew_point_2m',
];

export async function getForecast(latitude: number, longitude: number, signal?: AbortSignal): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: CURRENT_VARS.join(','),
    hourly: HOURLY_VARS.join(','),
    daily: DAILY_VARS.join(','),
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
    timezone: 'auto',
    forecast_days: '16',
  });

  const raw = await fetchJson<RawForecast>(`${API.forecast}?${params.toString()}`, { signal });

  if (!raw.current || !raw.hourly || !raw.daily) {
    throw new Error('The weather service returned an incomplete response.');
  }

  const hTimes = strArray(raw.hourly, 'time');
  const hTemp = numArray(raw.hourly, 'temperature_2m');
  const hApp = numArray(raw.hourly, 'apparent_temperature');
  const hHum = numArray(raw.hourly, 'relative_humidity_2m');
  const hPProb = numArray(raw.hourly, 'precipitation_probability');
  const hPrecip = numArray(raw.hourly, 'precipitation');
  const hCode = numArray(raw.hourly, 'weather_code');
  const hCloud = numArray(raw.hourly, 'cloud_cover');
  const hWind = numArray(raw.hourly, 'wind_speed_10m');
  const hWindDir = numArray(raw.hourly, 'wind_direction_10m');
  const hGust = numArray(raw.hourly, 'wind_gusts_10m');
  const hUv = numArray(raw.hourly, 'uv_index');
  const hVis = numArray(raw.hourly, 'visibility');

  const hourly: HourlyPoint[] = hTimes.map((time, i) => ({
    time,
    temperature: hTemp[i] ?? 0,
    apparentTemperature: at(hApp, i),
    humidity: at(hHum, i),
    precipitationProbability: at(hPProb, i),
    precipitation: at(hPrecip, i),
    weatherCode: hCode[i] ?? 0,
    cloudCover: at(hCloud, i),
    windSpeed: at(hWind, i),
    windDirection: at(hWindDir, i),
    windGusts: at(hGust, i),
    uvIndex: at(hUv, i),
    visibility: at(hVis, i),
  }));

  const dTimes = strArray(raw.daily, 'time');
  const dCode = numArray(raw.daily, 'weather_code');
  const dMax = numArray(raw.daily, 'temperature_2m_max');
  const dMin = numArray(raw.daily, 'temperature_2m_min');
  const dAppMax = numArray(raw.daily, 'apparent_temperature_max');
  const dAppMin = numArray(raw.daily, 'apparent_temperature_min');
  const dSunrise = strArray(raw.daily, 'sunrise');
  const dSunset = strArray(raw.daily, 'sunset');
  const dPrecip = numArray(raw.daily, 'precipitation_sum');
  const dPProb = numArray(raw.daily, 'precipitation_probability_max');
  const dWindMax = numArray(raw.daily, 'wind_speed_10m_max');
  const dWindDir = numArray(raw.daily, 'wind_direction_10m_dominant');
  const dUvMax = numArray(raw.daily, 'uv_index_max');

  const daily: DailyPoint[] = dTimes.map((date, i) => ({
    date,
    weatherCode: dCode[i] ?? 0,
    tempMax: dMax[i] ?? 0,
    tempMin: dMin[i] ?? 0,
    apparentMax: at(dAppMax, i),
    apparentMin: at(dAppMin, i),
    sunrise: dSunrise[i] ?? '',
    sunset: dSunset[i] ?? '',
    precipitationSum: at(dPrecip, i),
    precipitationProbability: at(dPProb, i),
    windMax: at(dWindMax, i),
    windDirection: at(dWindDir, i),
    uvMax: at(dUvMax, i),
  }));

  const cur = raw.current;
  const currentTime = String(cur.time ?? '');
  const hourIdx = hourly.findIndex((h) => h.time.slice(0, 13) === currentTime.slice(0, 13));
  const match = hourIdx >= 0 ? hourly[hourIdx] : undefined;

  const current = {
    time: currentTime,
    temperature: toNumber(cur.temperature_2m as Num) ?? 0,
    apparentTemperature: toNumber(cur.apparent_temperature as Num) ?? 0,
    humidity: toNumber(cur.relative_humidity_2m as Num) ?? 0,
    isDay: toNumber(cur.is_day as Num) === 1,
    precipitation: toNumber(cur.precipitation as Num) ?? 0,
    weatherCode: toNumber(cur.weather_code as Num) ?? 0,
    cloudCover: toNumber(cur.cloud_cover as Num) ?? 0,
    pressure: toNumber(cur.pressure_msl as Num) ?? 0,
    windSpeed: toNumber(cur.wind_speed_10m as Num) ?? 0,
    windDirection: toNumber(cur.wind_direction_10m as Num) ?? 0,
    windGusts: toNumber(cur.wind_gusts_10m as Num) ?? 0,
    dewPoint: toNumber(cur.dew_point_2m as Num),
    uvIndex: match?.uvIndex ?? null,
    visibility: match?.visibility ?? null,
  };

  return {
    timezone: raw.timezone ?? 'UTC',
    timezoneAbbreviation: raw.timezone_abbreviation ?? '',
    utcOffsetSeconds: raw.utc_offset_seconds ?? 0,
    current,
    hourly,
    daily,
    fetchedAt: Date.now(),
  };
}

interface RawAir {
  timezone?: string;
  current?: Record<string, Num | string>;
  hourly?: Record<string, (number | null)[] | string[]>;
}

function mapReading(time: string, src: Record<string, unknown>, index?: number): AirReading {
  const pick = (key: string): number | null => {
    if (index === undefined) return toNumber(src[key] as Num);
    return at(numArray(src, key), index);
  };
  return {
    time,
    usAqi: pick('us_aqi'),
    europeanAqi: pick('european_aqi'),
    pm2_5: pick('pm2_5'),
    pm10: pick('pm10'),
    carbonMonoxide: pick('carbon_monoxide'),
    nitrogenDioxide: pick('nitrogen_dioxide'),
    ozone: pick('ozone'),
    sulphurDioxide: pick('sulphur_dioxide'),
  };
}

const AIR_VARS = [
  'us_aqi',
  'european_aqi',
  'pm2_5',
  'pm10',
  'carbon_monoxide',
  'nitrogen_dioxide',
  'ozone',
  'sulphur_dioxide',
];

export async function getAirQuality(latitude: number, longitude: number, signal?: AbortSignal): Promise<AirQualityData> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: AIR_VARS.join(','),
    hourly: AIR_VARS.join(','),
    timezone: 'auto',
    forecast_days: '2',
  });

  const raw = await fetchJson<RawAir>(`${API.airQuality}?${params.toString()}`, { signal });
  if (!raw.current || !raw.hourly) throw new Error('Air quality data is not available for this location.');

  const times = strArray(raw.hourly, 'time');
  const hourly = times.map((time, i) => mapReading(time, raw.hourly as Record<string, unknown>, i));
  const current = mapReading(String(raw.current.time ?? ''), raw.current);

  return { current, hourly, timezone: raw.timezone ?? 'UTC', fetchedAt: Date.now() };
}

interface RawHistory {
  daily?: Record<string, (number | null)[] | string[]>;
}

export async function getHistory(latitude: number, longitude: number, days = 30, signal?: AbortSignal): Promise<HistoryData> {
  // The archive has a lag of several days. End the window 6 days ago to avoid empty values.
  const end = new Date(Date.now() - 6 * 86400000);
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    start_date: fmt(start),
    end_date: fmt(end),
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
    timezone: 'auto',
  });

  const raw = await fetchJson<RawHistory>(`${API.archive}?${params.toString()}`, { signal });
  if (!raw.daily) throw new Error('Historical data is not available for this location.');

  const dates = strArray(raw.daily, 'time');
  const max = numArray(raw.daily, 'temperature_2m_max');
  const min = numArray(raw.daily, 'temperature_2m_min');
  const precip = numArray(raw.daily, 'precipitation_sum');
  const code = numArray(raw.daily, 'weather_code');

  return {
    days: dates.map((date, i) => ({
      date,
      tempMax: at(max, i),
      tempMin: at(min, i),
      precipitation: at(precip, i),
      weatherCode: at(code, i),
    })),
    fetchedAt: Date.now(),
  };
}

interface RawRadar {
  host?: string;
  radar?: { past?: { time: number; path: string }[]; nowcast?: { time: number; path: string }[] };
}

export async function getRadar(signal?: AbortSignal): Promise<RadarData> {
  const raw = await fetchJson<RawRadar>(API.radar, { signal });
  const past = raw.radar?.past ?? [];
  const nowcast = raw.radar?.nowcast ?? [];
  const frames = [...past, ...nowcast].filter((f) => typeof f.time === 'number' && typeof f.path === 'string');
  if (!raw.host || frames.length === 0) throw new Error('Radar data is not available right now.');
  return { host: raw.host, frames, fetchedAt: Date.now() };
}
