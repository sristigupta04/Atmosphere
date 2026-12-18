import { Droplets, Sun, Umbrella, Wind } from 'lucide-react';
import { WeatherSceneLazy } from '@/components/three/WeatherSceneLazy';
import { SCENE_GRADIENTS } from '@/components/three/sceneTheme';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { useMotionEnabled } from '@/hooks/useThemeEffect';
import { formatClock } from '@/lib/format';
import { formatPrecip, formatTemp, formatWind, uvLevel } from '@/lib/units';
import { describeWeather, isPrecipitation } from '@/lib/weatherCodes';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { Place, WeatherData } from '@/types/weather';

export function WeatherHero({
  place,
  data,
  stale,
  refreshing,
}: {
  place: Place;
  data: WeatherData;
  stale: boolean;
  refreshing: boolean;
}) {
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const motionEnabled = useMotionEnabled();

  const { current, daily } = data;
  const condition = describeWeather(current.weatherCode, current.isDay);
  const today = daily[0];
  const uv = uvLevel(current.uvIndex);
  const rainy = isPrecipitation(condition.kind);

  return (
    <section
      aria-label="Current weather"
      className="relative isolate overflow-hidden rounded-[32px] border border-white/10 text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
    >
      <div className="absolute inset-0 -z-10" style={{ background: SCENE_GRADIENTS[condition.scene] }} />
      <WeatherSceneLazy kind={condition.scene} />

      {/* Legibility overlays */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-black/10 to-black/15" />
      {condition.scene === 'fog' && <div className="pointer-events-none absolute inset-0 -z-10 bg-white/10 backdrop-blur-[3px]" />}
      {condition.scene === 'thunder' && motionEnabled && (
        <div className="lightning-flash pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.85),transparent_60%)]" />
      )}

      <div className="relative flex min-h-[440px] flex-col justify-between gap-8 p-6 sm:min-h-[480px] sm:p-8 lg:p-10">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" style={{ animation: motionEnabled ? 'pulse-dot 2s infinite' : undefined }} />
              Live conditions
            </p>
            <h1 className="mt-2 truncate text-2xl font-bold tracking-tight sm:text-3xl">{place.name}</h1>
            <p className="mt-0.5 truncate text-xs text-white/65 sm:text-sm">
              {[place.admin1, place.country].filter(Boolean).join(', ') || 'Selected location'}
              {data.timezone ? ` · ${data.timezone.replace('_', ' ')}` : ''}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-md">
              Local {formatClock(current.time, timeFormat)}
            </span>
            {(stale || refreshing) && (
              <span className="rounded-full border border-amber-300/25 bg-amber-300/15 px-3 py-1 text-[10px] font-semibold text-amber-100">
                {refreshing ? 'Updating…' : 'Stale data'}
              </span>
            )}
          </div>
        </header>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-1">
            <span className="text-[92px] font-extralight leading-[0.8] tracking-[-0.06em] sm:text-[124px] lg:text-[140px]">
              {formatTemp(current.temperature, tempUnit).replace('°', '')}
            </span>
            <span className="mt-1 text-3xl font-light text-white/70 sm:mt-2 sm:text-4xl">°{tempUnit.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-4 lg:pb-3 lg:text-right">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md lg:order-2 lg:h-20 lg:w-20">
              <WeatherIcon kind={condition.kind} isDay={current.isDay} size={38} className="!text-white" />
            </span>
            <div className="lg:order-1">
              <p className="text-xl font-semibold sm:text-2xl">{condition.label}</p>
              <p className="mt-1 text-sm text-white/75">Feels like {formatTemp(current.apparentTemperature, tempUnit, true)}</p>
              <p className="mt-0.5 text-sm text-white/60">
                H {formatTemp(today?.tempMax, tempUnit)} · L {formatTemp(today?.tempMin, tempUnit)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <HeroStat icon={<Wind size={15} />} label="Wind" value={formatWind(current.windSpeed, windUnit)} />
          <HeroStat icon={<Droplets size={15} />} label="Humidity" value={`${Math.round(current.humidity)}%`} />
          <HeroStat
            icon={<Umbrella size={15} />}
            label="Rain today"
            value={rainy || current.precipitation > 0 ? formatPrecip(current.precipitation) : `${Math.round(today?.precipitationProbability ?? 0)}%`}
            hint={rainy ? 'Current rate' : 'Chance'}
          />
          <HeroStat
            icon={<Sun size={15} />}
            label="UV index"
            value={current.uvIndex != null ? `${current.uvIndex.toFixed(1)}` : '--'}
            hint={uv.label}
          />
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/10 px-3.5 py-3 backdrop-blur-md">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
        {icon}
        {label}
      </div>
      <p className="mt-1.5 text-base font-semibold sm:text-lg">{value}</p>
      {hint && <p className="text-[11px] text-white/55">{hint}</p>}
    </div>
  );
}
