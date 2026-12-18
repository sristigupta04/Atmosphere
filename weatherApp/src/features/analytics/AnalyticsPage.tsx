import { useMemo } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CloudRain, Droplets, Snowflake, ThermometerSun } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { DataNote, ErrorState, Skeleton } from '@/components/ui/States';
import { axisTick, CHART_COLORS, chartGridStroke, chartTooltipLabelStyle, chartTooltipStyle } from '@/components/charts/chartTheme';
import { useActiveWeather, useHistory } from '@/hooks/useWeather';
import { formatDateLong, formatDateShort, weekdayShort } from '@/lib/format';
import { convertTemp, formatPrecip, formatTemp } from '@/lib/units';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';
import { describeWeather } from '@/lib/weatherCodes';

export function AnalyticsPage() {
  const { place, data, isLoading, isError, error, refetch } = useActiveWeather();
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const history = useHistory();

  const forecastChart = useMemo(() => {
    if (!data) return [];
    return data.daily.slice(0, 7).map((d, i) => ({
      label: i === 0 ? 'Today' : weekdayShort(d.date),
      max: convertTemp(d.tempMax, tempUnit),
      min: convertTemp(d.tempMin, tempUnit),
      rain: d.precipitationSum ?? 0,
    }));
  }, [data, tempUnit]);

  const historyChart = useMemo(() => {
    if (!history.data) return [];
    return history.data.days.map((d) => ({
      label: formatDateShort(d.date),
      max: d.tempMax != null ? convertTemp(d.tempMax, tempUnit) : null,
      min: d.tempMin != null ? convertTemp(d.tempMin, tempUnit) : null,
      rain: d.precipitation ?? 0,
    }));
  }, [history.data, tempUnit]);

  const summary = useMemo(() => {
    const days = history.data?.days ?? [];
    const highs = days.map((d) => d.tempMax).filter((v): v is number => v != null);
    const lows = days.map((d) => d.tempMin).filter((v): v is number => v != null);
    const totalRain = days.reduce((sum, d) => sum + (d.precipitation ?? 0), 0);
    let wettest: { date: string; mm: number } | null = null;
    for (const d of days) {
      if (d.precipitation != null && (!wettest || d.precipitation > wettest.mm)) wettest = { date: d.date, mm: d.precipitation };
    }
    const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
    return { avgHigh: avg(highs), avgLow: avg(lows), totalRain, wettest, count: days.length };
  }, [history.data]);

  if (isLoading && !data) {
    return (
      <div aria-busy="true" aria-label="Loading analytics" className="space-y-5">
        <Skeleton className="h-16 w-64 rounded-2xl" />
        <Skeleton className="h-80 w-full rounded-[24px]" />
        <Skeleton className="h-80 w-full rounded-[24px]" />
      </div>
    );
  }
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  return (
    <div>
      <PageHeader
        eyebrow="Insights"
        title="Weather analytics"
        description={`Temperature, rain and trend analysis for ${place.name}.`}
        actions={<span className="chip">{tempUnit === 'c' ? '°C' : '°F'} · mm</span>}
      />

      <Card padding="md">
        <div className="mb-4">
          <p className="eyebrow">Next 7 days</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">Forecast temperature and rain trend</h2>
        </div>
        <div className="h-[280px] w-full" role="img" aria-label={`7-day temperature and rain chart for ${place.name}`}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastChart} margin={{ top: 8, right: 4, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
              <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} />
              <YAxis yAxisId="temp" tick={axisTick} tickLine={false} axisLine={false} width={48} tickFormatter={(v: number) => `${Math.round(v)}°`} />
              <YAxis yAxisId="rain" orientation="right" tick={axisTick} tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => `${v}mm`} />
              <Tooltip
                contentStyle={chartTooltipStyle}
                labelStyle={chartTooltipLabelStyle}
                formatter={(value, name) => {
                  const n = Number(value);
                  if (name === 'rain') return [formatPrecip(n), 'Rain'];
                  return [`${Math.round(n)}°${tempUnit.toUpperCase()}`, name === 'max' ? 'High' : 'Low'];
                }}
              />
              <Bar yAxisId="rain" dataKey="rain" fill={CHART_COLORS.rain} opacity={0.45} radius={[5, 5, 0, 0]} maxBarSize={18} isAnimationActive={false} />
              <Line yAxisId="temp" type="monotone" dataKey="max" stroke={CHART_COLORS.max} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} isAnimationActive={false} />
              <Line yAxisId="temp" type="monotone" dataKey="min" stroke={CHART_COLORS.min} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-[var(--text-2)]">
          <LegendDot color={CHART_COLORS.max} label="High temperature" />
          <LegendDot color={CHART_COLORS.min} label="Low temperature" />
          <LegendDot color={CHART_COLORS.rain} label="Rain (mm)" />
        </div>
      </Card>

      <div className="mt-5">
        <p className="eyebrow">Historical record</p>
        <h2 className="mt-1 mb-4 text-lg font-bold tracking-tight">Past 30 days observed</h2>

        {history.isLoading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-[20px]" />
            ))}
            <Skeleton className="h-80 rounded-[24px] sm:col-span-2 lg:col-span-4" />
          </div>
        )}

        {history.isError && (
          <ErrorState
            title="Historical data unavailable"
            message="The historical archive could not be loaded for this location. It can have a delay of several days."
            onRetry={() => history.refetch()}
          />
        )}

        {history.data && (
          <>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard
                icon={<ThermometerSun size={16} />}
                label="Average high"
                value={summary.avgHigh != null ? formatTemp(summary.avgHigh, tempUnit, true) : '--'}
                sub={`${summary.count} days observed`}
              />
              <StatCard icon={<Snowflake size={16} />} label="Average low" value={summary.avgLow != null ? formatTemp(summary.avgLow, tempUnit, true) : '--'} sub="Daily minimum mean" />
              <StatCard icon={<CloudRain size={16} />} label="Total rain" value={formatPrecip(summary.totalRain)} sub="Sum of daily rain" />
              <StatCard
                icon={<Droplets size={16} />}
                label="Wettest day"
                value={summary.wettest ? formatPrecip(summary.wettest.mm) : '--'}
                sub={summary.wettest ? formatDateShort(summary.wettest.date) : 'No rain recorded'}
              />
            </div>

            <Card padding="md" className="mt-5">
              <h3 className="mb-4 text-base font-bold">Daily high, low and rain</h3>
              <div className="h-[300px] w-full" role="img" aria-label={`30-day historical weather chart for ${place.name}`}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={historyChart} margin={{ top: 8, right: 4, left: -14, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 6" stroke={chartGridStroke} vertical={false} />
                    <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={32} />
                    <YAxis yAxisId="temp" tick={axisTick} tickLine={false} axisLine={false} width={48} tickFormatter={(v: number) => `${Math.round(v)}°`} />
                    <YAxis yAxisId="rain" orientation="right" tick={axisTick} tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => `${v}mm`} />
                    <Tooltip
                      contentStyle={chartTooltipStyle}
                      labelStyle={chartTooltipLabelStyle}
                      formatter={(value, name) => {
                        const n = Number(value);
                        if (name === 'rain') return [formatPrecip(n), 'Rain'];
                        return [`${Math.round(n)}°${tempUnit.toUpperCase()}`, name === 'max' ? 'High' : 'Low'];
                      }}
                    />
                    <Legend wrapperStyle={{ display: 'none' }} />
                    <Bar yAxisId="rain" dataKey="rain" fill={CHART_COLORS.rain} opacity={0.4} radius={[4, 4, 0, 0]} maxBarSize={12} isAnimationActive={false} />
                    <Line yAxisId="temp" type="monotone" dataKey="max" stroke={CHART_COLORS.max} strokeWidth={2.2} dot={false} connectNulls isAnimationActive={false} />
                    <Line yAxisId="temp" type="monotone" dataKey="min" stroke={CHART_COLORS.min} strokeWidth={2.2} dot={false} connectNulls isAnimationActive={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card padding="none" className="mt-5 overflow-hidden">
              <div className="px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
                <p className="eyebrow">Daily log</p>
                <h3 className="mt-1 text-base font-bold">Recorded values</h3>
              </div>
              <div className="mt-3 max-h-[340px] overflow-y-auto px-2 pb-2 sm:px-3">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-[var(--surface-solid)] font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-3)]">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 font-normal">Date</th>
                      <th scope="col" className="px-3 py-2.5 font-normal">Condition</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">High</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">Low</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">Rain</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {[...(history.data.days ?? [])].reverse().map((d) => (
                      <tr key={d.date} className="hover:bg-[var(--surface)]">
                        <td className="px-3 py-2.5 text-[var(--text-2)]">
                          <span className="sm:hidden">{formatDateShort(d.date)}</span>
                          <span className="hidden sm:inline">{formatDateLong(d.date)}</span>
                        </td>
                        <td className="px-3 py-2.5">{describeWeather(d.weatherCode, true).label}</td>
                        <td className="px-3 py-2.5 text-right font-semibold">{formatTemp(d.tempMax, tempUnit)}</td>
                        <td className="px-3 py-2.5 text-right text-[var(--text-2)]">{formatTemp(d.tempMin, tempUnit)}</td>
                        <td className="px-3 py-2.5 text-right">{formatPrecip(d.precipitation)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <DataNote>
              Historical observations: Open-Meteo archive (reanalysis data), ending 6 days before today because of the archive delay. Past values are reanalysis, not raw station readings.
            </DataNote>
          </>
        )}
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <Card padding="sm" className="!rounded-[20px]">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-3)]">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">{icon}</span>
        {label}
      </div>
      <p className="mt-3 text-xl font-semibold">{value}</p>
      <p className="mt-0.5 text-[11px] text-[var(--text-2)]">{sub}</p>
    </Card>
  );
}
