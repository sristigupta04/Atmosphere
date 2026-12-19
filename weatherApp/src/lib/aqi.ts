export interface AqiCategory {
  label: string;
  color: string;
  advice: string;
}

/** US EPA Air Quality Index categories. */
export function aqiCategory(usAqi: number | null | undefined): AqiCategory {
  if (usAqi == null) {
    return { label: 'Unavailable', color: '#94a3b8', advice: 'Air quality data is not available for this location.' };
  }
  if (usAqi <= 50) {
    return { label: 'Good', color: '#22c55e', advice: 'Air quality is satisfactory. Outdoor activity is safe for most people.' };
  }
  if (usAqi <= 100) {
    return { label: 'Moderate', color: '#eab308', advice: 'Unusually sensitive people should limit long outdoor exertion.' };
  }
  if (usAqi <= 150) {
    return { label: 'Unhealthy for sensitive groups', color: '#f97316', advice: 'Sensitive groups should reduce long or intense outdoor activity.' };
  }
  if (usAqi <= 200) {
    return { label: 'Unhealthy', color: '#ef4444', advice: 'Everyone should reduce long outdoor exertion. Sensitive groups should stay indoors.' };
  }
  if (usAqi <= 300) {
    return { label: 'Very unhealthy', color: '#a855f7', advice: 'Health alert. Avoid outdoor exertion and keep windows closed.' };
  }
  return { label: 'Hazardous', color: '#dc2626', advice: 'Emergency conditions. Stay indoors and use filtered air if possible.' };
}

export interface Pollutant {
  key: 'pm2_5' | 'pm10' | 'ozone' | 'nitrogenDioxide' | 'sulphurDioxide' | 'carbonMonoxide';
  label: string;
  fullName: string;
  unit: string;
}

export const POLLUTANTS: Pollutant[] = [
  { key: 'pm2_5', label: 'PM2.5', fullName: 'Fine particles', unit: 'µg/m³' },
  { key: 'pm10', label: 'PM10', fullName: 'Coarse particles', unit: 'µg/m³' },
  { key: 'ozone', label: 'O₃', fullName: 'Ozone', unit: 'µg/m³' },
  { key: 'nitrogenDioxide', label: 'NO₂', fullName: 'Nitrogen dioxide', unit: 'µg/m³' },
  { key: 'sulphurDioxide', label: 'SO₂', fullName: 'Sulphur dioxide', unit: 'µg/m³' },
  { key: 'carbonMonoxide', label: 'CO', fullName: 'Carbon monoxide', unit: 'µg/m³' },
];
