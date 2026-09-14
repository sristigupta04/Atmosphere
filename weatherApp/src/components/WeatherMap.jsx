import { useState } from "react";
import {
  MapPin,
  Plus,
  Minus,
  Layers,
  Navigation,
  LocateFixed,
} from "lucide-react";

function WeatherMaps({ location }) {
  const [zoom, setZoom] = useState(10);
  const [activeLayer, setActiveLayer] = useState("Temperature");

  const layers = [
    "Temperature",
    "Precipitation",
    "Wind",
    "Clouds",
  ];

  const latitude = location?.latitude;
  const longitude = location?.longitude;

  const mapUrl =
    latitude != null && longitude != null
      ? `https://www.openstreetmap.org/export/embed.html?bbox=${
          longitude - 0.08
        }%2C${latitude - 0.05}%2C${
          longitude + 0.08
        }%2C${latitude + 0.05}&layer=mapnik&marker=${latitude}%2C${longitude}`
      : null;

  const increaseZoom = () => {
    setZoom((value) => Math.min(value + 1, 18));
  };

  const decreaseZoom = () => {
    setZoom((value) => Math.max(value - 1, 3));
  };

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
              Explore
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              Weather Maps
            </h2>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 sm:flex">
            <MapPin
              size={13}
              strokeWidth={1.7}
              className="text-black/35"
            />

            <span className="font-mono text-[9px] uppercase tracking-wider text-black/40">
              {location?.name || "Location"}
            </span>
          </div>
        </div>

        {/* Map Container */}
        <div className="relative overflow-hidden rounded-[26px] border border-black/5 bg-white">

          {/* Layer Controls */}
          <div className="absolute left-4 top-4 z-20 flex max-w-[calc(100%-32px)] flex-wrap gap-2">

            <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/95 px-3 py-2 shadow-sm backdrop-blur">
              <Layers
                size={14}
                strokeWidth={1.7}
                className="text-black/40"
              />

              <span className="font-mono text-[9px] uppercase tracking-wider text-black/45">
                Layers
              </span>
            </div>

            {layers.map((layer) => (
              <button
                key={layer}
                type="button"
                onClick={() => setActiveLayer(layer)}
                className={`rounded-full border px-3 py-2 text-[10px] transition ${
                  activeLayer === layer
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-black/10 bg-white/95 text-black/50 hover:border-black/25"
                }`}
              >
                {layer}
              </button>
            ))}
          </div>

          {/* Map */}
          <div className="relative h-[420px] w-full bg-[#e9e9e4] sm:h-[500px]">

            {mapUrl ? (
              <iframe
                title="Weather location map"
                src={mapUrl}
                className="h-full w-full border-0"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-sm text-black/40">
                  Map unavailable
                </p>
              </div>
            )}

            {/* Map Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/5" />

            {/* Location Badge */}
            <div className="absolute bottom-4 left-4 z-10 max-w-[calc(100%-120px)] rounded-[18px] border border-black/10 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white">
                  <MapPin
                    size={16}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#171717]">
                    {location?.name ||
                      "Current Location"}
                  </p>

                  <p className="mt-0.5 font-mono text-[8px] tracking-wider text-black/35">
                    {latitude != null
                      ? latitude.toFixed(4)
                      : "--"}
                    {" , "}
                    {longitude != null
                      ? longitude.toFixed(4)
                      : "--"}
                  </p>
                </div>

              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute bottom-4 right-4 z-10 flex flex-col overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-sm">

              <button
                type="button"
                onClick={increaseZoom}
                className="flex h-10 w-10 items-center justify-center border-b border-black/10 transition hover:bg-[#f5f5f1]"
                aria-label="Zoom in"
              >
                <Plus
                  size={17}
                  strokeWidth={1.7}
                />
              </button>

              <button
                type="button"
                onClick={decreaseZoom}
                className="flex h-10 w-10 items-center justify-center transition hover:bg-[#f5f5f1]"
                aria-label="Zoom out"
              >
                <Minus
                  size={17}
                  strokeWidth={1.7}
                />
              </button>

            </div>
          </div>

          {/* Bottom Information */}
          <div className="grid border-t border-black/5 sm:grid-cols-3">

            <div className="border-b border-black/5 p-5 sm:border-b-0 sm:border-r">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3ef]">
                  <Navigation
                    size={16}
                    strokeWidth={1.6}
                  />
                </div>

                <div>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                    Latitude
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    {latitude != null
                      ? latitude.toFixed(4)
                      : "--"}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-black/5 p-5 sm:border-b-0 sm:border-r">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3ef]">
                  <LocateFixed
                    size={16}
                    strokeWidth={1.6}
                  />
                </div>

                <div>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                    Longitude
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    {longitude != null
                      ? longitude.toFixed(4)
                      : "--"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5">
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                Active Layer
              </p>

              <p className="mt-2 text-sm font-semibold">
                {activeLayer}
              </p>
            </div>

          </div>
        </div>

        {/* Map Note */}
        <div className="mt-3 rounded-[20px] border border-black/5 bg-white p-4">
          <p className="text-xs leading-5 text-black/40">
            Map centered on your selected location.
            Choose a weather layer to explore the
            available map view.
          </p>
        </div>

        {/* Zoom Status */}
        <p className="mt-3 text-right font-mono text-[8px] uppercase tracking-[0.16em] text-black/25">
          Zoom level {zoom}
        </p>

      </div>
    </section>
  );
}

export default WeatherMaps;