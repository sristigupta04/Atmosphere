import { useNavigate } from 'react-router-dom';
import { useQueries } from '@tanstack/react-query';
import { Clock, Eye, MapPin, Star, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { LocationSearch } from '@/components/locations/LocationSearch';
import { Card } from '@/components/ui/Card';
import { EmptyState, Skeleton } from '@/components/ui/States';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { QUERY } from '@/config/constants';
import { placeLabel, placeShort } from '@/lib/format';
import { formatTemp, formatWind } from '@/lib/units';
import { describeWeather } from '@/lib/weatherCodes';
import { getForecast } from '@/services/weather';
import { useLocationsStore } from '@/store/useLocationsStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { Place } from '@/types/weather';

export function LocationsPage() {
  const active = useLocationsStore((s) => s.active);
  const favorites = useLocationsStore((s) => s.favorites);
  const recent = useLocationsStore((s) => s.recent);
  const setActive = useLocationsStore((s) => s.setActive);
  const toggleFavorite = useLocationsStore((s) => s.toggleFavorite);
  const removeFavorite = useLocationsStore((s) => s.removeFavorite);
  const clearRecent = useLocationsStore((s) => s.clearRecent);
  const tempUnit = useSettingsStore((s) => s.tempUnit);
  const windUnit = useSettingsStore((s) => s.windUnit);
  const navigate = useNavigate();

  const queries = useQueries({
    queries: favorites.map((f) => ({
      queryKey: ['weather', `${f.latitude.toFixed(3)},${f.longitude.toFixed(3)}`],
      queryFn: ({ signal }: { signal: AbortSignal }) => getForecast(f.latitude, f.longitude, signal),
      staleTime: QUERY.weatherStaleMs,
      retry: 1,
    })),
  });

  const isActiveSaved = favorites.some((f) => f.id === active.id);

  const openPlace = (place: Place) => {
    setActive(place);
    navigate('/');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Places"
        title="Locations"
        description="Search cities worldwide, save favorites and compare conditions side by side."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-5">
          <Card padding="md">
            <p className="eyebrow">Add a place</p>
            <h2 className="mt-1 mb-3 text-lg font-bold tracking-tight">Find any city</h2>
            <LocationSearch />
          </Card>

          <Card padding="md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Current location</p>
                <h2 className="mt-1 text-lg font-bold tracking-tight">{active.name}</h2>
                <p className="mt-0.5 text-xs text-[var(--text-2)]">{[active.admin1, active.country].filter(Boolean).join(', ')}</p>
                <p className="mt-2 font-mono text-[10px] text-[var(--text-3)]">
                  {active.latitude.toFixed(3)}, {active.longitude.toFixed(3)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(active)}
                className={`icon-btn ${isActiveSaved ? '!text-amber-300 !border-amber-300/40' : ''}`}
                aria-label={isActiveSaved ? 'Remove current location from favorites' : 'Save current location to favorites'}
                title={isActiveSaved ? 'Remove from favorites' : 'Save to favorites'}
              >
                <Star size={17} fill={isActiveSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
            {!isActiveSaved && (
              <button type="button" className="btn mt-4 !min-h-[36px] !px-3.5 !text-xs" onClick={() => toggleFavorite(active)}>
                <Star size={14} /> Save to favorites
              </button>
            )}
          </Card>

          <Card padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">History</p>
                <h2 className="mt-1 text-lg font-bold tracking-tight">Recent searches</h2>
              </div>
              {recent.length > 0 && (
                <button type="button" onClick={clearRecent} className="text-[11px] font-semibold text-[var(--text-3)] hover:text-[var(--text)]">
                  Clear
                </button>
              )}
            </div>
            {recent.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--text-2)]">Places you open will appear here.</p>
            ) : (
              <ul className="mt-3 space-y-1.5">
                {recent.map((place) => (
                  <li key={place.id}>
                    <button
                      type="button"
                      onClick={() => openPlace(place)}
                      className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[var(--surface-2)]"
                    >
                      <Clock size={14} className="shrink-0 text-[var(--text-3)]" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{place.name}</span>
                        <span className="block truncate text-[11px] text-[var(--text-2)]">
                          {[place.admin1, place.country].filter(Boolean).join(', ')}
                        </span>
                      </span>
                      {place.id === active.id && <span className="chip">Active</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <div>
            <p className="eyebrow">Saved</p>
            <h2 className="mt-1 mb-3 text-lg font-bold tracking-tight">Favorite locations</h2>
            {favorites.length === 0 ? (
              <Card padding="none">
                <EmptyState
                  icon={<Star size={20} />}
                  title="No favorite locations yet"
                  message="Search for a city and save it to see it here. Saved places appear in every search and can be compared."
                />
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {favorites.map((fav, index) => {
                  const query = queries[index];
                  const data = query?.data;
                  const condition = data ? describeWeather(data.current.weatherCode, data.current.isDay) : null;
                  return (
                    <Card key={fav.id} hover padding="md" className="!rounded-[22px]">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold">{fav.name}</h3>
                          <p className="truncate text-[11px] text-[var(--text-2)]">{placeLabel(fav)}</p>
                        </div>
                        <button
                          type="button"
                          className="icon-btn !h-8 !w-8"
                          onClick={() => removeFavorite(fav.id)}
                          aria-label={`Remove ${fav.name} from favorites`}
                          title="Remove"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {query?.isLoading && (
                        <div className="mt-4 space-y-2">
                          <Skeleton className="h-8 w-24" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                      )}
                      {query?.isError && <p className="mt-4 text-xs text-[var(--text-2)]">Weather is unavailable for this place right now.</p>}
                      {data && condition && (
                        <div className="mt-4">
                          <div className="flex items-end justify-between gap-2">
                            <span className="text-4xl font-bold tracking-tight">{formatTemp(data.current.temperature, tempUnit)}</span>
                            <WeatherIcon kind={condition.kind} isDay={data.current.isDay} size={32} />
                          </div>
                          <p className="mt-1 text-xs text-[var(--text-2)]">
                            {condition.label} · H {formatTemp(data.daily[0]?.tempMax, tempUnit)} / L {formatTemp(data.daily[0]?.tempMin, tempUnit)}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--text-3)]">Wind {formatWind(data.current.windSpeed, windUnit)}</p>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => openPlace(fav)}
                        className="btn mt-4 w-full !min-h-[38px] !text-xs"
                        disabled={fav.id === active.id}
                      >
                        <Eye size={14} />
                        {fav.id === active.id ? 'Showing now' : 'View weather'}
                      </button>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {favorites.length >= 2 && (
            <Card padding="none" className="overflow-hidden">
              <div className="px-5 pb-1 pt-5 sm:px-6 sm:pt-6">
                <p className="eyebrow">Side by side</p>
                <h2 className="mt-1 text-base font-bold">Compare favorites</h2>
              </div>
              <div className="mt-3 overflow-x-auto px-2 pb-2 sm:px-3">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-3)]">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 font-normal">Place</th>
                      <th scope="col" className="px-3 py-2.5 font-normal">Condition</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">Temp</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">High / Low</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">Humidity</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-normal">Wind</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {favorites.map((fav, i) => {
                      const data = queries[i]?.data;
                      const cond = data ? describeWeather(data.current.weatherCode, data.current.isDay) : null;
                      return (
                        <tr key={fav.id}>
                          <td className="px-3 py-2.5 font-semibold">
                            <span className="flex items-center gap-1.5">
                              <MapPin size={12} className="text-[var(--text-3)]" />
                              {placeShort(fav)}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-[var(--text-2)]">{cond?.label ?? '--'}</td>
                          <td className="px-3 py-2.5 text-right font-semibold">{data ? formatTemp(data.current.temperature, tempUnit) : '--'}</td>
                          <td className="px-3 py-2.5 text-right text-[var(--text-2)]">
                            {data ? `${formatTemp(data.daily[0]?.tempMax, tempUnit)} / ${formatTemp(data.daily[0]?.tempMin, tempUnit)}` : '--'}
                          </td>
                          <td className="px-3 py-2.5 text-right text-[var(--text-2)]">{data ? `${Math.round(data.current.humidity)}%` : '--'}</td>
                          <td className="px-3 py-2.5 text-right text-[var(--text-2)]">{data ? formatWind(data.current.windSpeed, windUnit) : '--'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>

      {recent.length > 0 && (
        <p className="mt-5 text-[11px] text-[var(--text-3)]">Preferences and saved places are stored in this browser only.</p>
      )}
    </div>
  );
}
