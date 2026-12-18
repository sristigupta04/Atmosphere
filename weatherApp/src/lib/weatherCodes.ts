import type { Condition, ConditionKind, SceneKind } from '@/types/weather';

interface Entry {
  label: string;
  kind: ConditionKind;
}

/** WMO weather interpretation codes used by Open-Meteo. */
const CODE_MAP: Record<number, Entry> = {
  0: { label: 'Clear sky', kind: 'clear' },
  1: { label: 'Mainly clear', kind: 'clear' },
  2: { label: 'Partly cloudy', kind: 'partly' },
  3: { label: 'Overcast', kind: 'cloudy' },
  45: { label: 'Fog', kind: 'fog' },
  48: { label: 'Depositing rime fog', kind: 'fog' },
  51: { label: 'Light drizzle', kind: 'drizzle' },
  53: { label: 'Drizzle', kind: 'drizzle' },
  55: { label: 'Dense drizzle', kind: 'drizzle' },
  56: { label: 'Light freezing drizzle', kind: 'drizzle' },
  57: { label: 'Freezing drizzle', kind: 'drizzle' },
  61: { label: 'Light rain', kind: 'rain' },
  63: { label: 'Rain', kind: 'rain' },
  65: { label: 'Heavy rain', kind: 'rain' },
  66: { label: 'Light freezing rain', kind: 'rain' },
  67: { label: 'Freezing rain', kind: 'rain' },
  71: { label: 'Light snow', kind: 'snow' },
  73: { label: 'Snow', kind: 'snow' },
  75: { label: 'Heavy snow', kind: 'snow' },
  77: { label: 'Snow grains', kind: 'snow' },
  80: { label: 'Light rain showers', kind: 'rain' },
  81: { label: 'Rain showers', kind: 'rain' },
  82: { label: 'Violent rain showers', kind: 'rain' },
  85: { label: 'Light snow showers', kind: 'snow' },
  86: { label: 'Snow showers', kind: 'snow' },
  95: { label: 'Thunderstorm', kind: 'thunder' },
  96: { label: 'Thunderstorm with hail', kind: 'thunder' },
  99: { label: 'Thunderstorm with heavy hail', kind: 'thunder' },
};

export function sceneFor(kind: ConditionKind, isDay: boolean): SceneKind {
  switch (kind) {
    case 'clear':
      return isDay ? 'clear-day' : 'clear-night';
    case 'partly':
      return isDay ? 'partly-day' : 'partly-night';
    case 'drizzle':
    case 'rain':
      return 'rain';
    case 'snow':
      return 'snow';
    case 'thunder':
      return 'thunder';
    case 'fog':
      return 'fog';
    default:
      return 'cloudy';
  }
}

export function describeWeather(code: number | null | undefined, isDay = true): Condition {
  const entry = (code != null && CODE_MAP[code]) || { label: 'Unknown', kind: 'cloudy' as const };
  let label = entry.label;
  if (code === 0 || code === 1) label = isDay ? 'Clear sky' : 'Clear night';
  return { label, kind: entry.kind, scene: sceneFor(entry.kind, isDay) };
}

export function isWetCode(code: number | null | undefined): boolean {
  return code != null && code in CODE_MAP;
}

export function isPrecipitation(kind: ConditionKind): boolean {
  return kind === 'rain' || kind === 'drizzle' || kind === 'snow' || kind === 'thunder';
}
