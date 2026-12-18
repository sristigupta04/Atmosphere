import type { TimeFormat } from './units';

/** Open-Meteo returns local wall-clock ISO strings like "2026-12-18T14:00". */
export function timeParts(iso: string | null | undefined): { hours: number; minutes: number } | null {
  if (!iso) return null;
  const match = /T(\d{2}):(\d{2})/.exec(iso);
  if (!match) return null;
  return { hours: Number(match[1]), minutes: Number(match[2]) };
}

export function formatHour(iso: string, format: TimeFormat = '12'): string {
  const parts = timeParts(iso);
  if (!parts) return '--';
  const { hours, minutes } = parts;
  if (format === '24') return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return minutes ? `${h}:${String(minutes).padStart(2, '0')} ${suffix}` : `${h} ${suffix}`;
}

export function formatClock(iso: string, format: TimeFormat = '12'): string {
  return formatHour(iso, format);
}

export function formatDateLong(dateOrIso: string): string {
  const date = dateOrIso.slice(0, 10);
  const d = new Date(`${date}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export function formatDateShort(dateOrIso: string): string {
  const date = dateOrIso.slice(0, 10);
  const d = new Date(`${date}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function weekdayShort(dateOrIso: string): string {
  const date = dateOrIso.slice(0, 10);
  const d = new Date(`${date}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

export function dayLabel(dateOrIso: string, index: number): string {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  if (dateOrIso.slice(0, 10) === todayStr || index === 0) return 'Today';
  const tomorrow = new Date(today.getTime() + 86400000);
  const tomorrowStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  if (dateOrIso.slice(0, 10) === tomorrowStr || index === 1) return 'Tomorrow';
  return weekdayShort(dateOrIso);
}

/** Find the index of the hourly point that matches the current local hour. */
export function currentHourIndex(hourlyTimes: string[], currentTime: string): number {
  const key = currentTime.slice(0, 13);
  const exact = hourlyTimes.findIndex((t) => t.slice(0, 13) === key);
  if (exact >= 0) return exact;
  const next = hourlyTimes.findIndex((t) => t >= currentTime);
  return next >= 0 ? next : 0;
}

export function placeLabel(place: { name: string; admin1?: string; country?: string }): string {
  return [place.name, place.admin1, place.country].filter(Boolean).join(', ');
}

export function placeShort(place: { name: string; countryCode?: string; country?: string }): string {
  return [place.name, place.countryCode || place.country].filter(Boolean).join(', ');
}

export function percent(value: number | null | undefined): string {
  return value == null ? '--' : `${Math.round(value)}%`;
}

export function decimal(value: number | null | undefined, digits = 1): string {
  return value == null || Number.isNaN(value) ? '--' : value.toFixed(digits);
}

/** Progress (0..1) through the daylight window for the local time string. */
export function daylightProgress(nowIso: string, sunriseIso: string, sunsetIso: string): number {
  const toMinutes = (iso: string) => {
    const p = timeParts(iso);
    return p ? p.hours * 60 + p.minutes : null;
  };
  const now = toMinutes(nowIso);
  const rise = toMinutes(sunriseIso);
  const set = toMinutes(sunsetIso);
  if (now == null || rise == null || set == null || set <= rise) return 0;
  if (now <= rise) return 0;
  if (now >= set) return 1;
  return (now - rise) / (set - rise);
}
