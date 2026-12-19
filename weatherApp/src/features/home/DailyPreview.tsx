import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { dayLabel, formatDateShort } from '@/lib/format';
import { convertTemp, formatTemp } from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { WeatherData } from '@/types/weather';

export function DailyPreview({ data }: { data: WeatherData }) {
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const days = data.daily.slice(0, 7);
  const weekMin = Math.min(...days.map((d) => d.tempMin));
  const weekMax = Math.max(...days.map((d) => d.tempMax));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex items-center justify-between px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
        <div>
          <p className="eyebrow">Extended outlook</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">7-day forecast</h2>
        </div>
        <Link to="/daily" className="btn !min-h-[36px] !px-3.5 !text-xs">
          16-day view <ArrowRight size={14} />
        </Link>
      </div>
      <ul className="px-2 pb-2 sm:px-3">
        {days.map((day, index) => {
          const condition = describeWeather(day.weatherCode, true);
          const left = ((convertTemp(day.tempMin, tempUnit) - convertTemp(weekMin, tempUnit)) / span) * 100;
          const width = Math.max(((day.tempMax - day.tempMin) / span) * 100, 6);
          return (
            <li
              key={day.date}
              className="grid grid-cols-[76px_44px_1fr_auto] items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-[var(--surface)] sm:grid-cols-[110px_52px_1fr_auto] sm:gap-4 sm:px-4"
            >
              <div>
                <p className="text-sm font-semibold">{dayLabel(day.date, index)}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-3)]">{formatDateShort(day.date)}</p>
              </div>
              <div className="flex items-center justify-center">
                <WeatherIcon kind={condition.kind} isDay size={24} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs text-[var(--text-2)]">{condition.label}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-orange-400"
                      style={{ marginLeft: `${Math.min(Math.max(left, 0), 100 - width)}%`, width: `${Math.min(width, 100)}%` }}
                    />
                  </span>
                  <span className="hidden w-12 text-right text-[11px] text-sky-400 sm:inline">
                    {day.precipitationProbability != null ? `${Math.round(day.precipitationProbability)}%` : ''}
                  </span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 text-right">
                <span className="text-sm font-semibold">{formatTemp(day.tempMax, tempUnit)}</span>
                <span className="text-sm text-[var(--text-3)]">{formatTemp(day.tempMin, tempUnit)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
