import { Cloud, CloudRain, Droplets, Eye, Gauge, Sun, Thermometer, Wind, Waves } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import {
  dewPointComfort,
  formatPressure,
  formatPrecip,
  formatTemp,
  formatVisibility,
  formatWind,
  uvLevel,
  windDirectionLabel,
} from '@/lib/units';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { WeatherData } from '@/types/weather';

export function Highlights({ data }: { data: WeatherData }) {
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const { current } = data;
  const uv = uvLevel(current.uvIndex);

  const items = [
    {
      icon: <Thermometer size={16} />,
      label: 'Feels like',
      value: formatTemp(current.apparentTemperature, tempUnit, true),
      sub: current.apparentTemperature > current.temperature ? 'Warmer than actual' : current.apparentTemperature < current.temperature ? 'Cooler than actual' : 'Same as actual',
    },
    {
      icon: <Droplets size={16} />,
      label: 'Humidity',
      value: `${Math.round(current.humidity)}%`,
      sub: 'Relative humidity',
    },
    {
      icon: <Wind size={16} />,
      label: 'Wind',
      value: `${formatWind(current.windSpeed, windUnit)} ${windDirectionLabel(current.windDirection)}`,
      sub: `Gusts ${formatWind(current.windGusts, windUnit)}`,
    },
    {
      icon: <Gauge size={16} />,
      label: 'Pressure',
      value: formatPressure(current.pressure),
      sub: 'Mean sea level',
    },
    {
      icon: <Eye size={16} />,
      label: 'Visibility',
      value: formatVisibility(current.visibility, windUnit),
      sub: 'Horizontal distance',
    },
    {
      icon: <Sun size={16} />,
      label: 'UV index',
      value: current.uvIndex != null ? current.uvIndex.toFixed(1) : '--',
      sub: uv.label,
    },
    {
      icon: <Waves size={16} />,
      label: 'Dew point',
      value: formatTemp(current.dewPoint, tempUnit, true),
      sub: dewPointComfort(current.dewPoint),
    },
    {
      icon: <Cloud size={16} />,
      label: 'Cloud cover',
      value: `${Math.round(current.cloudCover)}%`,
      sub: 'Sky covered by cloud',
    },
    {
      icon: <CloudRain size={16} />,
      label: 'Precipitation',
      value: formatPrecip(current.precipitation),
      sub: 'Current rate',
    },
  ];

  return (
    <section aria-label="Current weather details">
      <div className="mb-3.5 flex items-end justify-between">
        <div>
          <p className="eyebrow">At a glance</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">Current conditions</h2>
        </div>
        <span className="chip hidden sm:inline-flex">Observed {data.timezoneAbbreviation || data.timezone}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.label} hover padding="sm" className="!rounded-[20px] sm:!p-5">
            <div className="flex items-center gap-2 text-[var(--text-3)]">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">{item.icon}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">{item.label}</span>
            </div>
            <p className="mt-3 text-lg font-semibold tracking-tight sm:text-xl">{item.value}</p>
            <p className="mt-0.5 text-[11px] text-[var(--text-2)]">{item.sub}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
