import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Umbrella } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { useActiveWeather } from '@/hooks/useWeather';
import { formatClock, formatDateLong } from '@/lib/format';
import { formatPrecip, formatTemp, formatWind, uvLevel } from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { DailyPoint } from '@/types/weather';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function CalendarPage() {
  const { place, data, isLoading, isError, error, refetch } = useActiveWeather();
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const [monthOffset, setMonthOffset] = useState(0);

  const byDate = useMemo(() => {
    const map = new Map<string, DailyPoint>();
    data?.daily.forEach((d) => map.set(d.date, d));
    return map;
  }, [data]);

  if (isLoading && !data) {
    return (
      <div aria-busy="true" aria-label="Loading calendar" className="space-y-5">
        <Skeleton className="h-16 w-64 rounded-2xl" />
        <Skeleton className="h-[520px] w-full rounded-[24px]" />
      </div>
    );
  }
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  const localDate = data.current.time.slice(0, 10);
  const [ty, tm] = localDate.split('-').map(Number);
  const baseMonth = new Date(ty, tm - 1, 1);
  const view = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + monthOffset, 1);
  const firstKey = monthKey(baseMonth);
  const lastForecast = data.daily[data.daily.length - 1]?.date ?? localDate;
  const [ly, lm] = lastForecast.split('-').map(Number);
  const lastKey = monthKey(new Date(ly, lm - 1, 1));
  const currentKey = monthKey(view);
  const canPrev = currentKey > firstKey;
  const canNext = currentKey < lastKey;

  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const startWeekday = view.getDay();
  const cells: Array<{ day: number; date: string } | null> = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => {
      const d = i + 1;
      return { day: d, date: `${view.getFullYear()}-${String(view.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
    }),
  ];

  const forecastDays = data.daily;
  const selectedDate = localDate;
  const selected = byDate.get(selectedDate) ?? forecastDays[0];

  return (
    <div>
      <PageHeader
        eyebrow="Planning"
        title="Weather calendar"
        description={`Monthly view of the forecast for ${place.name}. Days without forecast data stay empty.`}
        actions={<span className="chip">{forecastDays.length} forecast days</span>}
      />

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Card padding="md">
          <div className="mb-4 flex items-center justify-between">
            <button type="button" className="icon-btn" onClick={() => setMonthOffset((v) => v - 1)} disabled={!canPrev} aria-label="Previous month" style={{ opacity: canPrev ? 1 : 0.35 }}>
              <ChevronLeft size={17} />
            </button>
            <h2 className="text-base font-bold">
              {view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <button type="button" className="icon-btn" onClick={() => setMonthOffset((v) => v + 1)} disabled={!canNext} aria-label="Next month" style={{ opacity: canNext ? 1 : 0.35 }}>
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2" role="grid" aria-label={`Weather calendar for ${view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}>
            {WEEKDAYS.map((w) => (
              <div key={w} className="pb-1 text-center font-mono text-[9px] uppercase tracking-wider text-[var(--text-3)]">
                {w.slice(0, 2)}
                <span className="hidden sm:inline">{w.slice(2)}</span>
              </div>
            ))}
            {cells.map((cell, index) => {
              if (!cell) return <div key={`empty-${index}`} aria-hidden="true" />;
              const day = byDate.get(cell.date);
              const isToday = cell.date === localDate;
              const condition = day ? describeWeather(day.weatherCode, true) : null;
              return (
                <div
                  key={cell.date}
                  role="gridcell"
                  aria-label={`${formatDateLong(cell.date)}${day && condition ? `, ${condition.label}, high ${formatTemp(day.tempMax, tempUnit)}, low ${formatTemp(day.tempMin, tempUnit)}` : ', no forecast'}`}
                  className={`flex min-h-[78px] flex-col rounded-2xl border p-1.5 sm:min-h-[104px] sm:p-2.5 ${
                    isToday ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : day ? 'border-[var(--border)] bg-[var(--surface-2)]' : 'border-transparent'
                  }`}
                >
                  <span className={`text-[11px] font-semibold sm:text-xs ${isToday ? 'text-[var(--accent)]' : day ? '' : 'text-[var(--text-3)]'}`}>
                    {cell.day}
                  </span>
                  {day && condition && (
                    <>
                      <div className="mt-1 flex items-center gap-1 sm:mt-1.5">
                        <WeatherIcon kind={condition.kind} isDay size={17} />
                        <span className="hidden truncate text-[10px] text-[var(--text-2)] sm:inline">{condition.label}</span>
                      </div>
                      <p className="mt-auto pt-1 text-[10px] font-semibold sm:text-xs">
                        {formatTemp(day.tempMax, tempUnit)} <span className="font-normal text-[var(--text-3)]">{formatTemp(day.tempMin, tempUnit)}</span>
                      </p>
                      {(day.precipitationProbability ?? 0) >= 20 && (
                        <span className="hidden items-center gap-0.5 text-[10px] text-sky-400 sm:flex">
                          <Umbrella size={10} /> {Math.round(day.precipitationProbability ?? 0)}%
                        </span>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-2)]">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-[var(--accent)] bg-[var(--accent-soft)]" /> Today
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-[var(--border)] bg-[var(--surface-2)]" /> With forecast
            </span>
            <span>Empty days are outside the 16-day forecast range.</span>
          </div>
        </Card>

        <div className="space-y-5">
          {selected && (
            <Card padding="md">
              <p className="eyebrow">Today at a glance</p>
              <h2 className="mt-1 text-lg font-bold tracking-tight">{formatDateLong(selected.date)}</h2>
              {(() => {
                const condition = describeWeather(selected.weatherCode, true);
                return (
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-2)]">
                      <WeatherIcon kind={condition.kind} isDay size={30} />
                    </span>
                    <div>
                      <p className="text-base font-semibold">{condition.label}</p>
                      <p className="text-xs text-[var(--text-2)]">
                        {formatTemp(selected.tempMax, tempUnit)} / {formatTemp(selected.tempMin, tempUnit)}
                      </p>
                    </div>
                  </div>
                );
              })()}
              <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <Row label="Rain chance" value={selected.precipitationProbability != null ? `${Math.round(selected.precipitationProbability)}%` : '--'} />
                <Row label="Rain amount" value={formatPrecip(selected.precipitationSum)} />
                <Row label="Max wind" value={formatWind(selected.windMax, windUnit)} />
                <Row label="Max UV" value={selected.uvMax != null ? `${selected.uvMax.toFixed(1)} · ${uvLevel(selected.uvMax).label}` : '--'} />
                <Row label="Sunrise" value={formatClock(selected.sunrise, timeFormat)} />
                <Row label="Sunset" value={formatClock(selected.sunset, timeFormat)} />
              </dl>
            </Card>
          )}

          <Card padding="md">
            <p className="eyebrow">Upcoming events</p>
            <h3 className="mt-1 text-base font-bold">Forecast highlights</h3>
            <ul className="mt-3 space-y-2">
              {forecastDays
                .map((d) => {
                  const events: string[] = [];
                  if ((d.precipitationProbability ?? 0) >= 60) events.push(`Rain likely (${Math.round(d.precipitationProbability ?? 0)}%)`);
                  if (d.tempMax >= 38) events.push('Very hot day');
                  if (d.tempMin <= 2) events.push('Cold night');
                  if ((d.windMax ?? 0) >= 40) events.push('Strong wind');
                  if ((d.uvMax ?? 0) >= 8) events.push('Very high UV');
                  return events.length ? { date: d.date, events } : null;
                })
                .filter((x): x is { date: string; events: string[] } => x !== null)
                .slice(0, 6)
                .map((item) => (
                  <li key={item.date} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
                    <p className="text-xs font-semibold">{formatDateLong(item.date)}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-2)]">{item.events.join(' · ')}</p>
                  </li>
                ))}
              {forecastDays.every((d) => (d.precipitationProbability ?? 0) < 60 && d.tempMax < 38 && d.tempMin > 2 && (d.windMax ?? 0) < 40 && (d.uvMax ?? 0) < 8) && (
                <li className="text-xs text-[var(--text-2)]">No notable conditions in the forecast window.</li>
              )}
            </ul>
            <p className="mt-3 text-[11px] text-[var(--text-3)]">
              Highlights come from forecast thresholds. They are not official weather warnings.
            </p>
          </Card>
        </div>
      </div>
      <DataNote>Forecast window: {formatDateLong(forecastDays[0]?.date ?? localDate)} to {formatDateLong(lastForecast)}. Local dates use the location timezone ({data.timezone.replace('_', ' ')}).</DataNote>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-3)]">{label}</dt>
      <dd className="mt-0.5 font-semibold">{value}</dd>
    </div>
  );
}
