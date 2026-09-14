import { MapPin, Clock3 } from "lucide-react";

function Location({ location, weather }) {
  const currentTime = weather?.current?.time;

  const formattedTime = currentTime
    ? new Date(currentTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--:--";

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-8 sm:px-6 lg:px-8">

        {/* Location */}
        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white">
            <MapPin
              size={19}
              strokeWidth={2}
            />
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/40">
              Current Location
            </p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
              {location?.name || "Unknown"}
            </h1>

            <p className="mt-1 text-sm text-black/45">
              {location?.admin1
                ? `${location.admin1}, `
                : ""}
              {location?.country || ""}
            </p>
          </div>

        </div>

        {/* Local Time */}
        <div className="hidden items-center gap-3 sm:flex">

          <Clock3
            size={18}
            strokeWidth={1.8}
            className="text-black/40"
          />

          <div className="text-right">

            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/35">
              Local Time
            </p>

            <p className="mt-1 text-sm font-medium text-[#171717]">
              {formattedTime}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Location;