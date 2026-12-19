import { ArrowRight, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/States';
import { useAirQuality } from '@/hooks/useWeather';
import { aqiCategory } from '@/lib/aqi';

export function AirSummaryCard() {
  const { data, isLoading, isError } = useAirQuality();

  if (isLoading) {
    return (
      <Card padding="md">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="mt-3 h-9 w-28" />
        <Skeleton className="mt-4 h-2 w-full" />
      </Card>
    );
  }

  if (isError || !data) {
    return (
      <Card padding="md">
        <p className="eyebrow">Air quality</p>
        <p className="mt-2 text-sm text-[var(--text-2)]">Air quality data is not available for this location.</p>
        <Link to="/air-quality" className="btn mt-4 !min-h-[36px] !px-3.5 !text-xs">
          Open air quality <ArrowRight size={14} />
        </Link>
      </Card>
    );
  }

  const aqi = data.current.usAqi;
  const category = aqiCategory(aqi);
  const pct = aqi != null ? Math.min((aqi / 300) * 100, 100) : 0;

  return (
    <Card padding="md" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-3xl"
        style={{ background: category.color }}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Air quality</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight" style={{ color: category.color }}>
              {aqi ?? '--'}
            </span>
            <span className="text-xs text-[var(--text-2)]">US AQI</span>
          </div>
          <p className="mt-1 text-sm font-semibold" style={{ color: category.color }}>
            {category.label}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--text-2)]">
          <Wind size={18} />
        </span>
      </div>

      <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-[var(--surface-3)]">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: category.color }} />
      </div>
      <p className="relative mt-3 text-xs leading-relaxed text-[var(--text-2)]">{category.advice}</p>
      <Link to="/air-quality" className="btn relative mt-4 !min-h-[36px] !px-3.5 !text-xs">
        Air quality details <ArrowRight size={14} />
      </Link>
    </Card>
  );
}
