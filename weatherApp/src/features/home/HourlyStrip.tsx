import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { currentHourIndex, formatHour } from '@/lib/format';
import { formatTemp } from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { WeatherData } from '@/types/weather';

export function HourlyStrip({ data }: { data: WeatherData }) {
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const start = currentHourIndex(
    data.hourly.map((h) => h.time),
    data.current.time,
  );
  const hours = data.hourly.slice(start, start + 12);

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex items-center justify-between px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
        <div>
          <p className="eyebrow">Next 12 hours</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">Hourly forecast</h2>
        </div>
        <Link to="/hourly" className="btn !min-h-[36px] !px-3.5 !text-xs">
          Full forecast <ArrowRight size={14} />
        </Link>
      </div>
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5 pb-5 sm:px-6">
        {hours.map((hour, i) => {
          const condition = describeWeather(hour.weatherCode, data.current.isDay);
          return (
            <div
              key={hour.time}
              className={`flex min-w-[86px] flex-1 flex-col items-center gap-2 rounded-2xl border px-2 py-3.5 ${
                i === 0 ? 'border-[var(--border-strong)] bg-[var(--surface-2)]' : 'border-transparent'
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-3)]">
                {i === 0 ? 'Now' : formatHour(hour.time, timeFormat)}
              </span>
              <WeatherIcon kind={condition.kind} isDay={data.current.isDay} size={24} />
              <span className="text-base font-semibold">{formatTemp(hour.temperature, tempUnit)}</span>
              <span className={`text-[10px] ${(hour.precipitationProbability ?? 0) >= 20 ? 'text-sky-400' : 'text-[var(--text-3)]'}`}>
                {hour.precipitationProbability != null ? `${Math.round(hour.precipitationProbability)}%` : '--'}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
