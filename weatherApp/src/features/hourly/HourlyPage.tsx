import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CloudRain, Droplets, Eye, Sun, Wind } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Segmented } from '@/components/ui/Controls';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import {
  axisTick,
  CHART_COLORS,
  chartGridStroke,
  chartTooltipLabelStyle,
  chartTooltipStyle,
} from '@/components/charts/chartTheme';
import { useActiveWeather } from '@/hooks/useWeather';
import { formatHour } from '@/lib/format';
import { isDayAt, upcomingHours } from '@/lib/forecast';
import {
  convertTemp,
  formatPrecip,
  formatTemp,
  formatVisibility,
  formatWind,
  uvLevel,
  windDirectionLabel,
} from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';

type Metric = 'temp' | 'rain' | 'wind';

export function HourlyPage() {
  const { place, data, isLoading, isError, error, refetch } = useActiveWeather();
  const [metric, setMetric] = useState<Metric>('temp');
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const timeFormat = useSettingsStore((s) => s.timeFormat);

  const hours = useMemo(() => (data ? upcomingHours(data, 48) : []), [data]);
  const chartData = useMemo(
    () =>
      hours.map((h) => ({
        label: formatHour(h.time, timeFormat),
        temp: convertTemp(h.temperature, tempUnit),
        rain: h.precipitationProbability ?? 0,
        precip: h.precipitation ?? 0,
        wind: h.windSpeed ?? 0,
        windLabel: formatWind(h.windSpeed, windUnit),
      })),
    [hours, timeFormat, tempUnit, windUnit],
  );

  if (isLoading && !data) return <HourlySkeleton />;
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  return (
    <div>
      <PageHeader
        eyebrow="Forecast"
        title="Hourly forecast"
        description={`Next 48 hours for ${place.name}. ${data.timezone.replace('_', ' ')} local time.`}
        actions={<span className="chip">48 hours</span>}
      />

      <Card padding="md">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Interactive chart</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight">
              {metric === 'temp' ? 'Temperature trend' : metric === 'rain' ? 'Chance of rain' : 'Wind speed'}
            </h2>
          </div>
          <Segmented<Metric>
            label="Chart metric"
            value={metric}
            onChange={setMetric}
            size="sm"
            options={[
              { value: 'temp', label: 'Temperature' },
              { value: 'rain', label: 'Rain' },
              { value: 'wind', label: 'Wind' },
            ]}
          />
        </div>

        <div className="h-[280px] w-full sm:h-[320px]" role="img" aria-label={`Hourly ${metric} chart for ${place.name}`}>
          <ResponsiveContainer width="100%" height="100%">
            {metric === 'temp' ? (
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS.temp} stopOpacity={0.38} />
                    <stop offset="100%" stopColor={CHART_COLORS.temp} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
                <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${Math.round(v)}°`} width={48} />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartTooltipLabelStyle}
                  formatter={(value) => [`${Math.round(Number(value))}°${tempUnit.toUpperCase()}`, 'Temperature']}
                />
                <Area type="monotone" dataKey="temp" stroke={CHART_COLORS.temp} strokeWidth={2.5} fill="url(#tempFill)" isAnimationActive={false} />
              </AreaChart>
            ) : metric === 'rain' ? (
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
                <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} width={48} />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartTooltipLabelStyle}
                  formatter={(value, _name, item) => [
                    `${Math.round(Number(value))}% · ${formatPrecip((item?.payload as { precip?: number })?.precip)}`,
                    'Rain chance · amount',
                  ]}
                />
                <Bar dataKey="rain" fill={CHART_COLORS.rain} radius={[5, 5, 0, 0]} maxBarSize={10} isAnimationActive={false} />
              </BarChart>
            ) : (
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="windFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS.wind} stopOpacity={0.32} />
                    <stop offset="100%" stopColor={CHART_COLORS.wind} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
                <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} width={48} />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartTooltipLabelStyle}
                  formatter={(value, _name, item) => [
                    formatWind(Number(value), windUnit),
                    `Wind · ${(item?.payload as { windLabel?: string })?.windLabel ?? ''}`,
                  ]}
                />
                <Area type="monotone" dataKey="wind" stroke={CHART_COLORS.wind} strokeWidth={2.5} fill="url(#windFill)" isAnimationActive={false} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
        <DataNote>Forecast data: Open-Meteo. Values are model forecasts, not measurements.</DataNote>
      </Card>

      <Card padding="none" className="mt-5 overflow-hidden">
        <div className="px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
          <p className="eyebrow">Hour by hour</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">48-hour detail</h2>
        </div>

        <div className="mt-3 hidden grid-cols-[76px_1fr_72px_84px_84px_96px_72px] items-center gap-3 border-b border-[var(--border)] px-6 pb-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-3)] md:grid">
          <span>Time</span>
          <span>Condition</span>
          <span>Temp</span>
          <span>Rain</span>
          <span>Precip.</span>
          <span>Wind</span>
          <span>Humidity</span>
        </div>

        <ul className="divide-y divide-[var(--border)] px-2 pb-2 sm:px-3">
          {hours.map((hour, i) => {
            const isDay = isDayAt(hour.time, data.daily);
            const condition = describeWeather(hour.weatherCode, isDay);
            return (
              <li
                key={hour.time}
                className="grid grid-cols-[64px_1fr_auto] items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--surface)] md:grid-cols-[76px_1fr_72px_84px_84px_96px_72px] md:gap-3 md:px-3"
              >
                <span className="font-mono text-[11px] text-[var(--text-2)]">{i === 0 ? 'Now' : formatHour(hour.time, timeFormat)}</span>
                <span className="flex min-w-0 items-center gap-2.5">
                  <WeatherIcon kind={condition.kind} isDay={isDay} size={20} />
                  <span className="truncate text-xs font-medium">{condition.label}</span>
                </span>
                <span className="text-right text-sm font-semibold md:text-left">{formatTemp(hour.temperature, tempUnit)}</span>
                <span className="hidden items-center gap-1 text-xs text-[var(--text-2)] md:flex">
                  <Droplets size={12} className="text-sky-400" />
                  {hour.precipitationProbability != null ? `${Math.round(hour.precipitationProbability)}%` : '--'}
                </span>
                <span className="hidden text-xs text-[var(--text-2)] md:block">{formatPrecip(hour.precipitation)}</span>
                <span className="hidden items-center gap-1 text-xs text-[var(--text-2)] md:flex">
                  <Wind size={12} className="text-emerald-400" />
                  {formatWind(hour.windSpeed, windUnit)}
                  <span className="text-[var(--text-3)]">{windDirectionLabel(hour.windDirection)}</span>
                </span>
                <span className="hidden text-xs text-[var(--text-2)] md:block">{hour.humidity != null ? `${Math.round(hour.humidity)}%` : '--'}</span>
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <MiniFacts
          icon={<CloudRain size={16} />}
          title="Wettest hour"
          value={wettest(hours)}
          sub="Highest chance of rain in 48 hours"
        />
        <MiniFacts
          icon={<Sun size={16} />}
          title="Peak UV"
          value={peakUv(hours)}
          sub="Highest UV index in 48 hours"
        />
        <MiniFacts
          icon={<Eye size={16} />}
          title="Lowest visibility"
          value={lowestVisibility(hours, windUnit)}
          sub="Worst visibility in 48 hours"
        />
      </div>
    </div>
  );
}

function MiniFacts({ icon, title, value, sub }: { icon: React.ReactNode; title: string; value: string; sub: string }) {
  return (
    <Card padding="sm" className="!rounded-[20px]">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-3)]">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">{icon}</span>
        {title}
      </div>
      <p className="mt-3 text-lg font-semibold">{value}</p>
      <p className="mt-0.5 text-[11px] text-[var(--text-2)]">{sub}</p>
    </Card>
  );
}

function wettest(hours: { time: string; precipitationProbability: number | null }[]): string {
  let best: { time: string; p: number } | null = null;
  for (const h of hours) {
    if (h.precipitationProbability == null) continue;
    if (!best || h.precipitationProbability > best.p) best = { time: h.time, p: h.precipitationProbability };
  }
  if (!best || best.p <= 0) return 'No rain expected';
  return `${Math.round(best.p)}% at ${formatHour(best.time, '12')}`;
}

function peakUv(hours: { uvIndex: number | null }[]): string {
  const values = hours.map((h) => h.uvIndex).filter((v): v is number => v != null);
  if (values.length === 0) return '--';
  const peak = Math.max(...values);
  return `${peak.toFixed(1)} · ${uvLevel(peak).label}`;
}

function lowestVisibility(hours: { visibility: number | null }[], unit: Parameters<typeof formatVisibility>[1]): string {
  const values = hours.map((h) => h.visibility).filter((v): v is number => v != null);
  if (values.length === 0) return '--';
  return formatVisibility(Math.min(...values), unit);
}

function HourlySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading hourly forecast" className="space-y-5">
      <Skeleton className="h-16 w-72 rounded-2xl" />
      <Skeleton className="h-[380px] w-full rounded-[24px]" />
      <Skeleton className="h-96 w-full rounded-[24px]" />
    </div>
  );
}
