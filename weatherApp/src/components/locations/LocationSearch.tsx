import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Clock, Loader2, LocateFixed, MapPin, Search, Star, X } from 'lucide-react';
import { QUERY } from '@/config/constants';
import { useDebouncedValue } from '@/hooks/useWeather';
import { useGeolocation } from '@/hooks/useGeolocation';
import { placeLabel, placeShort } from '@/lib/format';
import { parseCoordinates, searchPlaces } from '@/services/geo';
import { useLocationsStore } from '@/store/useLocationsStore';
import type { Place } from '@/types/weather';

export function LocationSearch({ autoFocus = false, onClose }: { autoFocus?: boolean; onClose?: () => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(autoFocus);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounced = useDebouncedValue(query.trim(), 300);

  const active = useLocationsStore((s) => s.active);
  const favorites = useLocationsStore((s) => s.favorites);
  const recent = useLocationsStore((s) => s.recent);
  const setActive = useLocationsStore((s) => s.setActive);
  const { locate, status, error: geoError } = useGeolocation();

  const coords = parseCoordinates(debounced);
  const canSearch = debounced.length >= 2 && !coords;

  const { data, isFetching, isError } = useQuery({
    queryKey: ['geo', debounced],
    queryFn: ({ signal }) => searchPlaces(debounced, signal),
    enabled: canSearch,
    staleTime: QUERY.geoStaleMs,
    retry: 0,
  });

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const results: Place[] = coords ? [coords] : (data ?? []);

  const choose = (place: Place) => {
    setActive(place);
    setQuery('');
    setOpen(false);
    inputRef.current?.blur();
    onClose?.();
  };

  const showResults = open && query.trim().length > 0;
  const suggestions = recent.filter((p) => p.id !== active.id).slice(0, 4);
  const favs = favorites.filter((p) => p.id !== active.id).slice(0, 4);

  return (
    <div
      className="w-full"
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="relative">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)]" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results.length > 0) {
              e.preventDefault();
              choose(results[0]);
            }
            if (e.key === 'Escape') onClose?.();
          }}
          role="combobox"
          aria-expanded={showResults}
          aria-controls="location-results"
          aria-autocomplete="list"
          aria-label="Search for a city"
          placeholder="Search any city or lat, lon"
          className="field !pl-10 !pr-10"
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--text-3)] hover:text-[var(--text)]"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {showResults && (
        <div id="location-results" role="listbox" aria-label="City results" className="mt-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-1.5 shadow-[var(--shadow)]">
          {isFetching && results.length === 0 && (
            <p className="flex items-center gap-2 px-3 py-3 text-xs text-[var(--text-2)]">
              <Loader2 size={14} className="animate-spin" /> Searching…
            </p>
          )}
          {isError && (
            <p role="alert" className="px-3 py-3 text-xs text-[var(--bad)]">
              Search failed. Check your connection and try again.
            </p>
          )}
          {!isFetching && !isError && results.length === 0 && query.trim().length >= 2 && (
            <p className="px-3 py-3 text-xs text-[var(--text-2)]">No cities found. Try a different spelling or type lat, lon.</p>
          )}
          {!isFetching && !isError && results.length === 0 && query.trim().length < 2 && (
            <p className="px-3 py-3 text-xs text-[var(--text-2)]">Type at least 2 letters to search.</p>
          )}
          {results.map((place) => (
            <button
              key={place.id}
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => choose(place)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--surface-2)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <MapPin size={15} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">{place.name}</span>
                <span className="block truncate text-[11px] text-[var(--text-2)]">
                  {[place.admin1, place.country].filter(Boolean).join(', ') || `${place.latitude.toFixed(2)}, ${place.longitude.toFixed(2)}`}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {open && !showResults && query.trim().length === 0 && (
        <div className="mt-3 space-y-3">
          <button type="button" onClick={locate} disabled={status === 'locating'} className="btn w-full justify-center">
            {status === 'locating' ? <Loader2 size={15} className="animate-spin" /> : <LocateFixed size={15} />}
            {status === 'locating' ? 'Finding your location…' : 'Use my current location'}
          </button>
          {geoError && (
            <p role="alert" className="px-1 text-xs leading-relaxed text-[var(--bad)]">
              {geoError}
            </p>
          )}

          {favs.length > 0 && (
            <SuggestionGroup title="Favorites" icon={<Star size={12} />} places={favs} onSelect={choose} />
          )}
          {suggestions.length > 0 && (
            <SuggestionGroup title="Recent" icon={<Clock size={12} />} places={suggestions} onSelect={choose} />
          )}
        </div>
      )}
    </div>
  );
}

function SuggestionGroup({
  title,
  icon,
  places,
  onSelect,
}: {
  title: string;
  icon: React.ReactNode;
  places: Place[];
  onSelect: (place: Place) => void;
}) {
  return (
    <div>
      <p className="eyebrow flex items-center gap-1.5 px-1">
        {icon}
        {title}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {places.map((place) => (
          <button
            key={place.id}
            type="button"
            onClick={() => onSelect(place)}
            className="chip !normal-case hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            title={placeLabel(place)}
          >
            {placeShort(place)}
          </button>
        ))}
      </div>
    </div>
  );
}
