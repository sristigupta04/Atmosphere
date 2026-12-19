import { describe, expect, it } from 'vitest';
import { convertTemp, formatTemp, formatVisibility, formatWind, uvLevel, windDirectionLabel } from './units';
import { dayLabel, daylightProgress, formatHour, placeLabel } from './format';
import { describeWeather, isPrecipitation, sceneFor } from './weatherCodes';
import { aqiCategory } from './aqi';
import { parseCoordinates } from '@/services/geo';
import { isDayAt, upcomingHours } from './forecast';
import type { WeatherData } from '@/types/weather';

describe('units', () => {
  it('converts Celsius to Fahrenheit', () => {
    expect(convertTemp(0, 'f')).toBe(32);
    expect(convertTemp(100, 'f')).toBe(212);
    expect(convertTemp(25, 'c')).toBe(25);
  });

  it('formats temperatures and handles missing values', () => {
    expect(formatTemp(24.6, 'c')).toBe('25°');
    expect(formatTemp(24.6, 'f')).toBe('76°');
    expect(formatTemp(null, 'c')).toBe('--');
  });

  it('formats wind in each unit', () => {
    expect(formatWind(36, 'kmh')).toBe('36 km/h');
    expect(formatWind(36, 'ms')).toBe('10 m/s');
    expect(formatWind(10, 'mph')).toBe('6.2 mph');
    expect(formatWind(null, 'kmh')).toBe('--');
  });

  it('converts visibility from metres', () => {
    expect(formatVisibility(25000, 'kmh')).toBe('25 km');
    expect(formatVisibility(1609.34, 'mph')).toBe('1.0 mi');
  });

  it('maps wind direction to compass points', () => {
    expect(windDirectionLabel(0)).toBe('N');
    expect(windDirectionLabel(90)).toBe('E');
    expect(windDirectionLabel(225)).toBe('SW');
    expect(windDirectionLabel(359)).toBe('N');
  });

  it('classifies UV levels', () => {
    expect(uvLevel(1).label).toBe('Low');
    expect(uvLevel(4).label).toBe('Moderate');
    expect(uvLevel(12).label).toBe('Extreme');
  });
});

describe('weather codes', () => {
  it('describes clear day and night', () => {
    expect(describeWeather(0, true)).toMatchObject({ label: 'Clear sky', scene: 'clear-day' });
    expect(describeWeather(0, false)).toMatchObject({ label: 'Clear night', scene: 'clear-night' });
  });

  it('maps rain, snow, thunder and fog', () => {
    expect(describeWeather(63, true).kind).toBe('rain');
    expect(describeWeather(75, true)).toMatchObject({ label: 'Heavy snow', scene: 'snow' });
    expect(describeWeather(95, true).scene).toBe('thunder');
    expect(describeWeather(45, true).scene).toBe('fog');
  });

  it('handles unknown codes safely', () => {
    expect(describeWeather(1234, true).label).toBe('Unknown');
    expect(describeWeather(null, true).label).toBe('Unknown');
  });

  it('marks precipitation kinds', () => {
    expect(isPrecipitation('rain')).toBe(true);
    expect(isPrecipitation('clear')).toBe(false);
    expect(sceneFor('drizzle', true)).toBe('rain');
  });
});

describe('air quality', () => {
  it('categorises US AQI', () => {
    expect(aqiCategory(30).label).toBe('Good');
    expect(aqiCategory(80).label).toBe('Moderate');
    expect(aqiCategory(140).label).toBe('Unhealthy for sensitive groups');
    expect(aqiCategory(180).label).toBe('Unhealthy');
    expect(aqiCategory(250).label).toBe('Very unhealthy');
    expect(aqiCategory(350).label).toBe('Hazardous');
    expect(aqiCategory(null).label).toBe('Unavailable');
  });
});

describe('formatting', () => {
  it('formats hours in 12 and 24 hour clocks', () => {
    expect(formatHour('2026-12-18T14:00', '12')).toBe('2 PM');
    expect(formatHour('2026-12-18T00:00', '12')).toBe('12 AM');
    expect(formatHour('2026-12-18T14:30', '24')).toBe('14:30');
    expect(formatHour('bad', '12')).toBe('--');
  });

  it('computes daylight progress', () => {
    expect(daylightProgress('2026-12-18T05:00', '2026-12-18T06:00', '2026-12-18T18:00')).toBe(0);
    expect(daylightProgress('2026-12-18T12:00', '2026-12-18T06:00', '2026-12-18T18:00')).toBe(0.5);
    expect(daylightProgress('2026-12-18T20:00', '2026-12-18T06:00', '2026-12-18T18:00')).toBe(1);
  });

  it('labels days and places', () => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    expect(dayLabel(iso, 0)).toBe('Today');
    expect(placeLabel({ name: 'Patna', admin1: 'Bihar', country: 'India' })).toBe('Patna, Bihar, India');
  });
});

describe('location helpers', () => {
  it('parses coordinate input', () => {
    expect(parseCoordinates('25.59, 85.13')).toMatchObject({ latitude: 25.59, longitude: 85.13 });
    expect(parseCoordinates('91, 0')).toBeNull();
    expect(parseCoordinates('Patna')).toBeNull();
  });
});

describe('forecast helpers', () => {
  const daily = [
    {
      date: '2026-12-18',
      weatherCode: 0,
      tempMax: 25,
      tempMin: 12,
      apparentMax: 25,
      apparentMin: 12,
      sunrise: '2026-12-18T06:30',
      sunset: '2026-12-18T17:10',
      precipitationSum: 0,
      precipitationProbability: 0,
      windMax: 10,
      windDirection: 0,
      uvMax: 4,
    },
  ];

  it('finds day and night from sunrise and sunset', () => {
    expect(isDayAt('2026-12-18T12:00', daily)).toBe(true);
    expect(isDayAt('2026-12-18T05:00', daily)).toBe(false);
    expect(isDayAt('2026-12-18T18:00', daily)).toBe(false);
  });

  it('slices hourly points from the current hour', () => {
    const hourly = [0, 1, 2, 3, 4].map((i) => ({
      time: `2026-12-18T${String(10 + i).padStart(2, '0')}:00`,
      temperature: 20 + i,
      apparentTemperature: null,
      humidity: null,
      precipitationProbability: null,
      precipitation: null,
      weatherCode: 0,
      cloudCover: null,
      windSpeed: null,
      windDirection: null,
      windGusts: null,
      uvIndex: null,
      visibility: null,
    }));
    const data = {
      timezone: 'Asia/Kolkata',
      timezoneAbbreviation: 'IST',
      utcOffsetSeconds: 19800,
      current: { time: '2026-12-18T12:15' },
      hourly,
      daily,
      fetchedAt: Date.now(),
    } as unknown as WeatherData;
    const upcoming = upcomingHours(data, 2);
    expect(upcoming.map((h) => h.time)).toEqual(['2026-12-18T12:00', '2026-12-18T13:00']);
  });
});
