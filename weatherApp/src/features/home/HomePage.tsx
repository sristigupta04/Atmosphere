import { QUERY } from '@/config/constants';
import { useActiveWeather } from '@/hooks/useWeather';
import { errorMessage } from '@/services/http';
import { Skeleton, ErrorState } from '@/components/ui/States';
import { AirSummaryCard } from './AirSummaryCard';
import { DailyPreview } from './DailyPreview';
import { Highlights } from './Highlights';
import { HourlyStrip } from './HourlyStrip';
import { SunCard } from './SunCard';
import { WeatherHero } from './WeatherHero';

export function HomePage() {
  const { place, data, isLoading, isFetching, isError, error, refetch } = useActiveWeather();

  if (isLoading && !data) return <HomeSkeleton />;
  if (isError && !data) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;
  if (!data) return null;

  const stale = Date.now() - data.fetchedAt > QUERY.staleDataMs;

  return (
    <div className="space-y-5 sm:space-y-7">
      <WeatherHero place={place} data={data} stale={stale} refreshing={isFetching} />
      {isError && data && (
        <p role="status" className="rounded-2xl border border-amber-300/25 bg-amber-300/10 px-4 py-3 text-xs text-amber-200">
          Could not refresh the forecast. Showing the last loaded data.
        </p>
      )}
      <Highlights data={data} />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <HourlyStrip data={data} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <SunCard data={data} />
          <AirSummaryCard />
        </div>
      </div>
      <DailyPreview data={data} />
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading weather" className="space-y-6">
      <Skeleton className="h-[440px] w-full rounded-[32px] sm:h-[480px]" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-[20px]" />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Skeleton className="h-64 rounded-[24px]" />
        <Skeleton className="h-64 rounded-[24px]" />
      </div>
    </div>
  );
}
