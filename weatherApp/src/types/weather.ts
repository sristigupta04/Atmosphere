export interface Place {
  id: number | string;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  countryCode?: string;
  admin1?: string;
  timezone?: string;
}

export type SceneKind =
  | 'clear-day'
  | 'clear-night'
  | 'partly-day'
  | 'partly-night'
  | 'cloudy'
  | 'rain'
  | 'snow'
  | 'thunder'
  | 'fog';

export type ConditionKind =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder';

export interface Condition {
  label: string;
  kind: ConditionKind;
  scene: SceneKind;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  isDay: boolean;
  precipitation: number;
  weatherCode: number;
  cloudCover: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
  dewPoint: number | null;
  uvIndex: number | null;
  visibility: number | null;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  apparentTemperature: number | null;
  humidity: number | null;
  precipitationProbability: number | null;
  precipitation: number | null;
  weatherCode: number;
  cloudCover: number | null;
  windSpeed: number | null;
  windDirection: number | null;
  windGusts: number | null;
  uvIndex: number | null;
  visibility: number | null;
}

export interface DailyPoint {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  apparentMax: number | null;
  apparentMin: number | null;
  sunrise: string;
  sunset: string;
  precipitationSum: number | null;
  precipitationProbability: number | null;
  windMax: number | null;
  windDirection: number | null;
  uvMax: number | null;
}

export interface WeatherData {
  timezone: string;
  timezoneAbbreviation: string;
  utcOffsetSeconds: number;
  current: CurrentWeather;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
  fetchedAt: number;
}

export interface AirReading {
  time: string;
  usAqi: number | null;
  europeanAqi: number | null;
  pm2_5: number | null;
  pm10: number | null;
  carbonMonoxide: number | null;
  nitrogenDioxide: number | null;
  ozone: number | null;
  sulphurDioxide: number | null;
}

export interface AirQualityData {
  current: AirReading;
  hourly: AirReading[];
  timezone: string;
  fetchedAt: number;
}

export interface HistoryDay {
  date: string;
  tempMax: number | null;
  tempMin: number | null;
  precipitation: number | null;
  weatherCode: number | null;
}

export interface HistoryData {
  days: HistoryDay[];
  fetchedAt: number;
}

export interface RadarFrame {
  time: number;
  path: string;
}

export interface RadarData {
  host: string;
  frames: RadarFrame[];
  fetchedAt: number;
}
