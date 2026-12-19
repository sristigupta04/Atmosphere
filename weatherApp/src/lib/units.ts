export type TemperatureUnit = 'c' | 'f';
export type WindUnit = 'kmh' | 'mph' | 'ms' | 'kn';
export type TimeFormat = '12' | '24';
export type ThemeMode = 'dark' | 'light' | 'system';

/** Convert a Celsius value to the selected temperature unit (unrounded). */
export function convertTemp(celsius: number, unit: TemperatureUnit): number {
  return unit === 'f' ? celsius * 1.8 + 32 : celsius;
}

export function formatTemp(celsius: number | null | undefined, unit: TemperatureUnit, withUnit = false): string {
  if (celsius == null || Number.isNaN(celsius)) return '--';
  const value = Math.round(convertTemp(celsius, unit));
  return `${value}°${withUnit ? (unit === 'f' ? 'F' : 'C') : ''}`;
}

const WIND_FACTORS: Record<WindUnit, number> = { kmh: 1, mph: 0.621371, ms: 1 / 3.6, kn: 1.94384 };
const WIND_LABELS: Record<WindUnit, string> = { kmh: 'km/h', mph: 'mph', ms: 'm/s', kn: 'kn' };

export function formatWind(kmh: number | null | undefined, unit: WindUnit): string {
  if (kmh == null || Number.isNaN(kmh)) return '--';
  const value = kmh * WIND_FACTORS[unit];
  const rounded = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
  return `${rounded} ${WIND_LABELS[unit]}`;
}

export function windUnitLabel(unit: WindUnit): string {
  return WIND_LABELS[unit];
}

export function formatPressure(hPa: number | null | undefined): string {
  if (hPa == null || Number.isNaN(hPa)) return '--';
  return `${Math.round(hPa)} hPa`;
}

/** Visibility is provided in metres by Open-Meteo. */
export function formatVisibility(metres: number | null | undefined, unit: WindUnit): string {
  if (metres == null || Number.isNaN(metres)) return '--';
  const km = metres / 1000;
  if (unit === 'mph') {
    const miles = km * 0.621371;
    return `${miles < 10 ? miles.toFixed(1) : Math.round(miles)} mi`;
  }
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`;
}

export function formatPrecip(mm: number | null | undefined): string {
  if (mm == null || Number.isNaN(mm)) return '--';
  return `${mm < 10 ? mm.toFixed(1) : Math.round(mm)} mm`;
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

export function windDirectionLabel(degrees: number | null | undefined): string {
  if (degrees == null || Number.isNaN(degrees)) return '--';
  const index = Math.round((((degrees % 360) + 360) % 360) / 22.5) % 16;
  return COMPASS[index];
}

export function uvLevel(uv: number | null | undefined): { label: string; color: string } {
  if (uv == null) return { label: 'Unknown', color: '#94a3b8' };
  if (uv < 3) return { label: 'Low', color: '#22c55e' };
  if (uv < 6) return { label: 'Moderate', color: '#eab308' };
  if (uv < 8) return { label: 'High', color: '#f97316' };
  if (uv < 11) return { label: 'Very high', color: '#ef4444' };
  return { label: 'Extreme', color: '#a855f7' };
}

export function dewPointComfort(dew: number | null | undefined): string {
  if (dew == null) return 'Unknown';
  if (dew < 10) return 'Dry and comfortable';
  if (dew < 16) return 'Comfortable';
  if (dew < 21) return 'Slightly humid';
  if (dew < 25) return 'Humid';
  return 'Oppressive';
}
