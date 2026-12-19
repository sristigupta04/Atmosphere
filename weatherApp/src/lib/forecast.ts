import { currentHourIndex } from './format';
import type { DailyPoint, HourlyPoint, WeatherData } from '@/types/weather';

export function isDayAt(iso: string, daily: DailyPoint[]): boolean {
  const date = iso.slice(0, 10);
  const day = daily.find((d) => d.date === date);
  if (!day || !day.sunrise || !day.sunset) return true;
  const time = iso.slice(11, 16);
  return time >= day.sunrise.slice(11, 16) && time < day.sunset.slice(11, 16);
}

/** Returns the hourly points from the current hour onward. */
export function upcomingHours(data: WeatherData, count = 48): HourlyPoint[] {
  const start = currentHourIndex(
    data.hourly.map((h) => h.time),
    data.current.time,
  );
  return data.hourly.slice(start, start + count);
}
