import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Leaf, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { axisTick, CHART_COLORS, chartGridStroke, chartTooltipLabelStyle, chartTooltipStyle } from '@/components/charts/chartTheme';
import { useActiveWeather, useAirQuality } from '@/hooks/useWeather';
import { aqiCategory, POLLUTANTS } from '@/lib/aqi';
import { currentHourIndex, formatHour } from '@/lib/format';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';

export function AirQualityPage() {
  const { place } = useActiveWeather();
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const { data, isLoading, isError, error, refetch } = useAirQuality();

  const trend = useMemo(() => {
    if (!data) return [];
    const start = currentHourIndex(
      data.hourly.map((h) => h.time),
      data.current.time,
    );
    return data.hourly.slice(start, start + 48).map((h) => ({
      label: formatHour(h.time, timeFormat),
      pm25: h.pm2_5,
      pm10: h.pm10,
      aqi: h.usAqi,
    }));
  }, [data, timeFormat]);

  if (isLoading && !data) return <AirSkeleton />;
  if (isError && !data) return <ErrorState title="Air quality unavailable" message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  const current = data.current;
  const category = aqiCategory(current.usAqi);
  const aqi = current.usAqi;
  const scalePct = aqi != null ? Math.min((aqi / 300) * 100, 100) : 0;

  return (
    <div>
      <PageHeader
        eyebrow="Health"
        title="Air quality"
        description={`Air quality and pollutant levels for ${place.name}. AQI is reported on the US EPA scale.`}
        actions={<span className="chip">{data.timezone.replace('_', ' ')}</span>}
      />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <Card padding="lg" className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl"
            style={{ background: category.color }}
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Current air quality</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-6xl font-bold leading-none tracking-tight sm:text-7xl" style={{ color: category.color }}>
                    {aqi ?? '--'}
                  </span>
                  <span className="pb-1.5 text-sm text-[var(--text-2)]">US AQI</span>
                </div>
                <p className="mt-2 text-lg font-semibold" style={{ color: category.color }}>
                  {category.label}
                </p>
              </div>
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ background: `color-mix(in srgb, ${category.color} 18%, transparent)`, color: category.color }}
              >
                <ShieldCheck size={22} />
              </span>
            </div>

            <div className="relative mt-6">
              <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
                <div className="h-full rounded-full transition-all" style={{ width: `${scalePct}%`, background: category.color }} />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--text-3)]">
                <span>0 Good</span>
                <span>100 Moderate</span>
                <span>200 Unhealthy</span>
                <span>300+</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold">
                <Leaf size={14} className="text-emerald-400" /> Health guidance
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-2)]">{category.advice}</p>
            </div>
            {current.europeanAqi != null && (
              <p className="mt-3 text-[11px] text-[var(--text-3)]">European AQI for reference: {Math.round(current.europeanAqi)}</p>
            )}
          </div>
        </Card>

        <Card padding="lg">
          <p className="eyebrow">Pollutants</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">Current concentrations</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {POLLUTANTS.map((p) => {
              const value = current[p.key];
              return (
                <div key={p.key} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-3)]">{p.label}</p>
                  <p className="mt-1.5 text-lg font-semibold">
                    {value != null ? (value < 10 ? value.toFixed(1) : Math.round(value)) : '--'}
                  </p>
                  <p className="text-[10px] text-[var(--text-3)]">{p.unit}</p>
                  <p className="mt-1 truncate text-[10px] text-[var(--text-2)]">{p.fullName}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card padding="md" className="mt-5">
        <div className="mb-4">
          <p className="eyebrow">48-hour trend</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">Particulate matter forecast</h2>
        </div>
        <div className="h-[280px] w-full" role="img" aria-label={`Air quality trend chart for ${place.name}`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="pm25Fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.pm25} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={CHART_COLORS.pm25} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
              <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
              <YAxis tick={axisTick} tickLine={false} axisLine={false} width={48} unit="µg" />
              <Tooltip contentStyle={chartTooltipStyle} labelStyle={chartTooltipLabelStyle} formatter={(value) => [`${Number(value).toFixed(1)} µg/m³`]} />
              <Area type="monotone" dataKey="pm25" name="PM2.5" stroke={CHART_COLORS.pm25} strokeWidth={2.2} fill="url(#pm25Fill)" connectNulls isAnimationActive={false} />
              <Area type="monotone" dataKey="pm10" name="PM10" stroke={CHART_COLORS.pm10} strokeWidth={2.2} fill="none" connectNulls isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-2)]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: CHART_COLORS.pm25 }} /> PM2.5 (fine particles)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: CHART_COLORS.pm10 }} /> PM10 (coarse particles)
          </span>
        </div>
        <DataNote>
          Air quality data: Open-Meteo air quality API (CAMS model). Concentrations are model forecasts. AQI categories follow the US EPA scale.
        </DataNote>
      </Card>
    </div>
  );
}

function AirSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading air quality" className="space-y-5">
      <Skeleton className="h-16 w-64 rounded-2xl" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-80 rounded-[24px]" />
        <Skeleton className="h-80 rounded-[24px]" />
      </div>
      <Skeleton className="h-80 rounded-[24px]" />
    </div>
  );
}
