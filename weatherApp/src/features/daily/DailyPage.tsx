import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Droplets, Flower2, Sun, Sunrise, Sunset, Umbrella, Wind } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { useActiveWeather } from '@/hooks/useWeather';
import { dayLabel, formatClock, formatDateShort } from '@/lib/format';
import { convertTemp, formatPrecip, formatTemp, formatWind, uvLevel, windDirectionLabel } from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';

export function DailyPage() {
  const { place, data, isLoading, isError, error, refetch } = useActiveWeather();
  const [expanded, setExpanded] = useState<string | null>(null);
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const timeFormat = useSettingsStore((s) => s.timeFormat);

  if (isLoading && !data) return <DailySkeleton />;
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  const days = data.daily;
  const weekMin = Math.min(...days.map((d) => d.tempMin));
  const weekMax = Math.max(...days.map((d) => d.tempMax));

  return (
    <div>
      <PageHeader
        eyebrow="Forecast"
        title="16-day forecast"
        description={`Daily outlook for ${place.name}. Select a day to see full details.`}
        actions={<span className="chip">{days.length} days</span>}
      />

      <Card padding="none" className="overflow-hidden">
        <ul className="divide-y divide-[var(--border)]">
          {days.map((day, index) => {
            const condition = describeWeather(day.weatherCode, true);
            const open = expanded === day.date;
            const min = convertTemp(day.tempMin, tempUnit);
            const max = convertTemp(day.tempMax, tempUnit);
            const wMin = convertTemp(weekMin, tempUnit);
            const wMax = convertTemp(weekMax, tempUnit);
            const wSpan = wMax - wMin || 1;
            const left = ((min - wMin) / wSpan) * 100;
            const width = Math.max(((max - min) / wSpan) * 100, 5);
            const uv = uvLevel(day.uvMax);

            return (
              <li key={day.date}>
                <button
                  type="button"
                  onClick={() => setExpanded(open ? null : day.date)}
                  aria-expanded={open}
                  aria-controls={`day-${day.date}`}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-4 text-left transition-colors hover:bg-[var(--surface)] sm:grid-cols-[130px_1fr_1fr_auto] sm:px-6"
                >
                  <span>
                    <span className="block text-sm font-semibold">{dayLabel(day.date, index)}</span>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-3)]">{formatDateShort(day.date)}</span>
                  </span>

                  <span className="hidden items-center gap-2.5 sm:flex">
                    <WeatherIcon kind={condition.kind} isDay size={22} />
                    <span className="text-xs text-[var(--text-2)]">{condition.label}</span>
                  </span>

                  {/* Mobile condition + rain */}
                  <span className="col-start-1 row-start-2 flex items-center gap-3 sm:hidden">
                    <WeatherIcon kind={condition.kind} isDay size={20} />
                    <span className="text-xs text-[var(--text-2)]">{condition.label}</span>
                    <span className="flex items-center gap-1 text-[11px] text-sky-400">
                      <Umbrella size={12} />
                      {day.precipitationProbability != null ? `${Math.round(day.precipitationProbability)}%` : '--'}
                    </span>
                  </span>

                  <span className="hidden items-center gap-2.5 sm:flex">
                    <span className="w-9 text-right text-sm font-semibold">{formatTemp(day.tempMax, tempUnit)}</span>
                    <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-3)]">
                      <span
                        className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[var(--accent)] via-amber-300 to-orange-400"
                        style={{ left: `${Math.min(Math.max(left, 0), 100 - width)}%`, width: `${Math.min(width, 100)}%` }}
                      />
                    </span>
                    <span className="w-9 text-sm text-[var(--text-3)]">{formatTemp(day.tempMin, tempUnit)}</span>
                  </span>

                  <span className="flex items-center justify-end gap-2">
                    <span className="flex flex-col items-end sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-semibold sm:hidden">
                        {formatTemp(day.tempMax, tempUnit)} <span className="font-normal text-[var(--text-3)]">{formatTemp(day.tempMin, tempUnit)}</span>
                      </span>
                      <span className="hidden w-12 items-center justify-end gap-1 text-xs text-sky-400 sm:flex">
                        <Droplets size={12} />
                        {day.precipitationProbability != null ? `${Math.round(day.precipitationProbability)}%` : '--'}
                      </span>
                    </span>
                    <ChevronDown size={16} className={`shrink-0 text-[var(--text-3)] transition-transform ${open ? 'rotate-180' : ''}`} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`day-${day.date}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mx-4 mb-4 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:mx-6 sm:grid-cols-4 sm:p-5">
                        <Detail icon={<Umbrella size={14} />} label="Rain chance" value={day.precipitationProbability != null ? `${Math.round(day.precipitationProbability)}%` : '--'} sub={formatPrecip(day.precipitationSum)} />
                        <Detail icon={<Wind size={14} />} label="Max wind" value={formatWind(day.windMax, windUnit)} sub={windDirectionLabel(day.windDirection)} />
                        <Detail icon={<Sun size={14} />} label="Max UV" value={day.uvMax != null ? day.uvMax.toFixed(1) : '--'} sub={uv.label} />
                        <Detail icon={<Flower2 size={14} />} label="Feels like" value={`${formatTemp(day.apparentMax, tempUnit)} / ${formatTemp(day.apparentMin, tempUnit)}`} sub="High / low" />
                        <Detail icon={<Sunrise size={14} />} label="Sunrise" value={formatClock(day.sunrise, timeFormat)} />
                        <Detail icon={<Sunset size={14} />} label="Sunset" value={formatClock(day.sunset, timeFormat)} />
                        <Detail icon={<Droplets size={14} />} label="High / low" value={`${formatTemp(day.tempMax, tempUnit)} / ${formatTemp(day.tempMin, tempUnit)}`} />
                        <Detail icon={<WeatherIcon kind={condition.kind} isDay size={14} />} label="Condition" value={condition.label} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Card>
      <DataNote>
        Forecast days 1 to 16 from Open-Meteo. Accuracy decreases for later days; day 10 and beyond are a trend, not a precise prediction.
      </DataNote>
    </div>
  );
}

function Detail({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-3)]">
        {icon}
        {label}
      </div>
      <p className="mt-1.5 text-sm font-semibold">{value}</p>
      {sub && <p className="text-[11px] text-[var(--text-2)]">{sub}</p>}
    </div>
  );
}

function DailySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading daily forecast" className="space-y-5">
      <Skeleton className="h-16 w-72 rounded-2xl" />
      <Skeleton className="h-[560px] w-full rounded-[24px]" />
    </div>
  );
}
