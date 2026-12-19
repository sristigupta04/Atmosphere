import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, Loader2, Pause, Play } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Segmented } from '@/components/ui/Controls';
import { DataNote } from '@/components/ui/States';
import { useResolvedTheme } from '@/hooks/useThemeEffect';
import { useActiveWeather, useRadar } from '@/hooks/useWeather';
import { errorMessage } from '@/services/http';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { Place } from '@/types/weather';

type Mode = 'radar' | 'wind' | 'clouds' | 'temp';

const WINDY_OVERLAY: Record<Exclude<Mode, 'radar'>, string> = {
  wind: 'wind',
  clouds: 'clouds',
  temp: 'temp',
};

function windyUrl(place: Place, overlay: string): string {
  const { latitude: lat, longitude: lon } = place;
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    detailLat: String(lat),
    detailLon: String(lon),
    zoom: '6',
    level: 'surface',
    overlay,
    product: 'ecmwf',
    marker: 'true',
    calendar: 'now',
    type: 'map',
    location: 'coordinates',
    metricWind: 'default',
    metricTemp: 'default',
    radarRange: '-1',
  });
  return `https://embed.windy.com/embed2.html?${params.toString()}`;
}

export function RadarPage() {
  const { place } = useActiveWeather();
  const [mode, setMode] = useState<Mode>('radar');

  return (
    <div>
      <PageHeader
        eyebrow="Maps"
        title="Radar & weather maps"
        description={`Live radar, wind, clouds and temperature maps around ${place.name}. Zoom and pan the map.`}
      />

      <div className="mb-4">
        <Segmented<Mode>
          label="Map layer"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'radar', label: 'Rain radar' },
            { value: 'wind', label: 'Wind' },
            { value: 'clouds', label: 'Clouds' },
            { value: 'temp', label: 'Temperature' },
          ]}
        />
      </div>

      {mode === 'radar' ? <RadarView place={place} /> : <WindyView place={place} mode={mode} />}
    </div>
  );
}

function RadarView({ place }: { place: Place }) {
  const theme = useResolvedTheme();
  const timeFormat = useSettingsStore((s) => s.timeFormat);
  const { data: radar, isLoading, isError, error, refetch } = useRadar();
  const frames = useMemo(() => radar?.frames ?? [], [radar]);
  const [frameIdx, setFrameIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const defaultIdx = useMemo(() => {
    const nowSec = Date.now() / 1000;
    let idx = -1;
    frames.forEach((f, i) => {
      if (f.time <= nowSec + 60) idx = i;
    });
    return idx >= 0 ? idx : Math.max(frames.length - 1, 0);
  }, [frames]);

  useEffect(() => {
    setFrameIdx(null);
  }, [radar?.fetchedAt]);

  const activeIdx = frameIdx ?? defaultIdx;
  const frame = frames[activeIdx];

  useEffect(() => {
    if (!playing || frames.length === 0) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => {
        const current = prev ?? defaultIdx;
        return (current + 1) % frames.length;
      });
    }, 700);
    return () => clearInterval(timer);
  }, [playing, frames.length, defaultIdx]);

  const frameLabel = frame
    ? new Date(frame.time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: timeFormat === '12' })
    : '--:--';

  return (
    <div className="space-y-5">
      <div className={`map-shell ${theme === 'dark' ? 'map-dark' : ''} relative h-[420px] overflow-hidden rounded-[24px] border border-[var(--border)] shadow-[var(--shadow)] sm:h-[540px]`}>
        <MapContainer key={place.id} center={[place.latitude, place.longitude]} zoom={7} scrollWheelZoom className="h-full w-full">
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {radar && frame && (
            <TileLayer
              key={frame.path}
              url={`${radar.host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`}
              opacity={0.78}
              zIndex={400}
              attribution='Radar &copy; <a href="https://www.rainviewer.com/">RainViewer</a>'
            />
          )}
          <CircleMarker
            center={[place.latitude, place.longitude]}
            radius={8}
            pathOptions={{ color: '#ffffff', weight: 2.5, fillColor: '#38bdf8', fillOpacity: 1 }}
          >
            <Popup>
              <strong>{place.name}</strong>
              <br />
              {[place.admin1, place.country].filter(Boolean).join(', ')}
            </Popup>
          </CircleMarker>
        </MapContainer>

        {isLoading && (
          <div className="pointer-events-none absolute inset-x-0 top-3 z-[500] mx-auto flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
            <Loader2 size={13} className="animate-spin" /> Loading radar frames…
          </div>
        )}
      </div>

      <Card padding="md">
        {isError && (
          <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--bad)]/25 bg-[color-mix(in_srgb,var(--bad)_10%,transparent)] px-4 py-3 text-xs">
            <span>Radar layer unavailable: {errorMessage(error)}. The base map still works.</span>
            <button type="button" className="btn !min-h-[32px] !px-3 !text-xs" onClick={() => refetch()}>
              Retry
            </button>
          </div>
        )}

        {frames.length > 0 && (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn btn-primary !h-10 !w-10 !p-0"
                onClick={() => {
                  if (!playing && frameIdx == null) setFrameIdx(defaultIdx);
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? 'Pause radar animation' : 'Play radar animation'}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <div className="min-w-[160px] flex-1">
                <input
                  type="range"
                  min={0}
                  max={frames.length - 1}
                  value={activeIdx}
                  onChange={(e) => {
                    setPlaying(false);
                    setFrameIdx(Number(e.target.value));
                  }}
                  aria-label="Radar frame time"
                  className="w-full accent-[var(--accent)]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--text-3)]">
                  <span>-2 h</span>
                  <span className="text-[var(--text)]">{frameLabel}</span>
                  <span>{activeIdx > defaultIdx ? 'Forecast' : activeIdx === defaultIdx ? 'Latest' : '+2 h'}</span>
                </div>
              </div>
              <button
                type="button"
                className="btn !min-h-[36px] !px-3.5 !text-xs"
                onClick={() => {
                  setPlaying(false);
                  setFrameIdx(defaultIdx);
                }}
              >
                Latest frame
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-2)]">
              <span>Light</span>
              <span className="h-2 w-40 rounded-full bg-[linear-gradient(90deg,#a5f3fc,#38bdf8,#6366f1,#a855f7,#f472b6,#facc15)]" aria-hidden="true" />
              <span>Heavy</span>
              <span className="ml-auto font-mono text-[10px] text-[var(--text-3)]">{frames.length} frames · approx. 2 hours</span>
            </div>
          </>
        )}
        <DataNote>
          Radar frames: RainViewer (composite precipitation radar, colour scheme 2). Frames after “Latest” are short-range nowcasts. Base map: OpenStreetMap.
        </DataNote>
      </Card>
    </div>
  );
}

function WindyView({ place, mode }: { place: Place; mode: Exclude<Mode, 'radar'> }) {
  const overlay = WINDY_OVERLAY[mode];
  const url = windyUrl(place, overlay);
  const title = mode === 'wind' ? 'Wind map' : mode === 'clouds' ? 'Cloud cover map' : 'Temperature map';

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-[24px] border border-[var(--border)] shadow-[var(--shadow)]">
        <iframe
          key={`${mode}-${place.latitude}-${place.longitude}`}
          title={`${title} for ${place.name}`}
          src={url}
          className="h-[420px] w-full border-0 sm:h-[560px]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-[var(--text-3)]">
          Interactive {title.toLowerCase()} powered by Windy.com (ECMWF model). Pan, zoom and use the Windy menu for more options.
        </p>
        <a href={url.replace('embed2.html', '')} target="_blank" rel="noreferrer" className="btn !min-h-[34px] !px-3 !text-xs">
          Open full map <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
