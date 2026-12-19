import { AlertTriangle, BellOff, CloudRain, Flame, ShieldAlert, Snowflake, Sun, Wind } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { useActiveWeather } from '@/hooks/useWeather';
import { dayLabel, formatDateShort } from '@/lib/format';
import { formatTemp } from '@/lib/units';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';

interface Highlight {
  date: string;
  title: string;
  detail: string;
  tone: 'info' | 'warn' | 'high';
  icon: React.ReactNode;
}

export function AlertsPage() {
  const { place, data, isLoading, isError, error, refetch } = useActiveWeather();
  const tempUnit = useSettingsStore((s) => s.tempUnit);

  if (isLoading && !data) {
    return (
      <div aria-busy="true" aria-label="Loading alerts" className="space-y-5">
        <Skeleton className="h-16 w-64 rounded-2xl" />
        <Skeleton className="h-44 w-full rounded-[24px]" />
        <Skeleton className="h-64 w-full rounded-[24px]" />
      </div>
    );
  }
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  const highlights: Highlight[] = [];
  data.daily.forEach((day, index) => {
    const label = `${dayLabel(day.date, index)}, ${formatDateShort(day.date)}`;
    if ((day.precipitationProbability ?? 0) >= 60) {
      highlights.push({
        date: day.date,
        title: 'Rain likely',
        detail: `${label}: ${Math.round(day.precipitationProbability ?? 0)}% chance, up to ${day.precipitationSum != null ? day.precipitationSum.toFixed(1) : '--'} mm.`,
        tone: 'info',
        icon: <CloudRain size={16} />,
      });
    }
    if (day.tempMax >= 38) {
      highlights.push({
        date: day.date,
        title: 'Very hot day',
        detail: `${label}: high of ${formatTemp(day.tempMax, tempUnit, true)}. Limit long outdoor activity and drink water.`,
        tone: 'high',
        icon: <Flame size={16} />,
      });
    } else if (day.tempMax >= 35) {
      highlights.push({
        date: day.date,
        title: 'Hot day',
        detail: `${label}: high of ${formatTemp(day.tempMax, tempUnit, true)}. Take breaks in the shade.`,
        tone: 'warn',
        icon: <Flame size={16} />,
      });
    }
    if (day.tempMin <= 2) {
      highlights.push({
        date: day.date,
        title: 'Cold night',
        detail: `${label}: low of ${formatTemp(day.tempMin, tempUnit, true)}. Protect people, pets and plants.`,
        tone: 'warn',
        icon: <Snowflake size={16} />,
      });
    }
    if ((day.windMax ?? 0) >= 40) {
      highlights.push({
        date: day.date,
        title: 'Strong wind',
        detail: `${label}: wind up to ${Math.round(day.windMax ?? 0)} km/h. Secure loose objects outdoors.`,
        tone: 'high',
        icon: <Wind size={16} />,
      });
    }
    if ((day.uvMax ?? 0) >= 8) {
      highlights.push({
        date: day.date,
        title: 'Very high UV',
        detail: `${label}: UV index up to ${(day.uvMax ?? 0).toFixed(1)}. Use shade and sunscreen around midday.`,
        tone: 'info',
        icon: <Sun size={16} />,
      });
    }
  });

  return (
    <div>
      <PageHeader
        eyebrow="Safety"
        title="Weather alerts"
        description={`Alert status and forecast highlights for ${place.name}.`}
        actions={<span className="chip">Official alerts: none connected</span>}
      />

      <Card padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-2)]">
          <BellOff size={20} />
        </span>
        <div>
          <h2 className="text-base font-bold">No official alerts are shown</h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--text-2)]">
            Official severe-weather warnings come from national weather agencies. The current data source (Open-Meteo) does not
            provide an official alert feed, and no alert provider key is configured. To keep this app honest, no alerts are
            invented. Push notifications need an official alert provider and a backend; both are outside this build.
          </p>
        </div>
      </Card>

      <div className="mt-5">
        <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow">Derived from the forecast</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight">Forecast highlights</h2>
          </div>
          <span className="chip">
            <AlertTriangle size={12} /> Not official warnings
          </span>
        </div>

        {highlights.length === 0 ? (
          <Card padding="md">
            <div className="flex items-center gap-3 text-sm text-[var(--text-2)]">
              <ShieldAlert size={18} className="text-emerald-400" />
              No notable conditions (heat, cold, strong wind, very high UV or likely rain) in the next {data.daily.length} days.
            </div>
          </Card>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.slice(0, 12).map((h) => (
              <li key={`${h.date}-${h.title}`}>
                <Card padding="sm" className="!rounded-[20px]">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        h.tone === 'high'
                          ? 'bg-[color-mix(in_srgb,var(--bad)_16%,transparent)] text-[var(--bad)]'
                          : h.tone === 'warn'
                            ? 'bg-amber-300/15 text-amber-300'
                            : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      }`}
                    >
                      {h.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{h.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-2)]">{h.detail}</p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}

        <DataNote>
          Highlights use fixed forecast thresholds: rain chance ≥ 60%, high ≥ 35°C, low ≤ 2°C, wind ≥ 40 km/h, UV ≥ 8. They are
          planning hints from the forecast, not official warnings. Always follow your national weather service for severe weather.
        </DataNote>
      </div>
    </div>
  );
}
