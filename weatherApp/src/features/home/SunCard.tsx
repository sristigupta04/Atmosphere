import { Sunrise, Sunset } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { daylightProgress, formatClock, timeParts } from '@/lib/format';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { WeatherData } from '@/types/weather';

export function SunCard({ data }: { data: WeatherData }) {
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const today = data.daily[0];
  if (!today) return null;

  const progress = daylightProgress(data.current.time, today.sunrise, today.sunset);
  const rise = timeParts(today.sunrise);
  const set = timeParts(today.sunset);
  let daylight = '--';
  if (rise && set) {
    const minutes = Math.max(set.hours * 60 + set.minutes - (rise.hours * 60 + rise.minutes), 0);
    daylight = `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }

  return (
    <Card padding="md">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Sun</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight">Daylight</h2>
        </div>
        <span className="chip">{daylight} of light</span>
      </div>

      <div className="relative mt-7 h-1.5 rounded-full bg-[var(--surface-3)]">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--accent-2)] via-amber-300 to-orange-400"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
        <span
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--bg)] bg-amber-300 shadow-[0_0_14px_rgba(252,211,77,0.9)]"
          style={{ left: `${Math.round(progress * 100)}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-300/15 text-amber-300">
            <Sunrise size={18} />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-3)]">Sunrise</p>
            <p className="mt-0.5 text-sm font-semibold">{formatClock(today.sunrise, timeFormat)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-400/15 text-orange-400">
            <Sunset size={18} />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-3)]">Sunset</p>
            <p className="mt-0.5 text-sm font-semibold">{formatClock(today.sunset, timeFormat)}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
