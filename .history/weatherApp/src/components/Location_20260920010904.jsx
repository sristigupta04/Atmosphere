```jsx
import {
  MapPin,
  Clock3,
  Globe2,
  CalendarDays,
} from "lucide-react";

function Location({ location, weather }) {
  const currentTime = weather?.current?.time;

  const timezone =
    location?.timezone ||
    weather?.timezone ||
    "auto";

  const formatTime = () => {
    if (!currentTime) return "--:--";

    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone:
          timezone === "auto"
            ? undefined
            : timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(currentTime));
    } catch {
      return new Date(
        currentTime
      ).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  };

  const formatDate = () => {
    if (!currentTime) return "Loading...";

    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone:
          timezone === "auto"
            ? undefined
            : timezone,
        weekday: "short",
        day: "2-digit",
        month: "short",
      }).format(new Date(currentTime));
    } catch {
      return new Date(
        currentTime
      ).toLocaleDateString([], {
        weekday: "short",
        day: "2-digit",
        month: "short",
      });
    }
  };

  const city =
    location?.name || "Unknown Location";

  const region = [
    location?.admin1,
    location?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
        <div
          className="
            relative
            overflow-hidden
            rounded-[28px]
            border
            border-black/[0.06]
            bg-white
            px-5
            py-5
            shadow-[0_8px_35px_rgba(0,0,0,0.04)]
            sm:px-7
            sm:py-6
          "
        >
          {/* Decorative gradient */}

          <div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-24
              h-52
              w-52
              rounded-full
              bg-gradient-to-br
              from-sky-100
              via-blue-50
              to-transparent
              blur-2xl
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-24
              left-1/3
              h-40
              w-40
              rounded-full
              bg-gradient-to-br
              from-amber-50
              to-transparent
              blur-2xl
            "
          />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Location */}

            <div className="flex min-w-0 items-center gap-4">
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-[#171717]
                  to-[#444]
                  text-white
                  shadow-lg
                  shadow-black/10
                "
              >
                <MapPin
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-emerald-50
                      px-2.5
                      py-1
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[0.12em]
                      text-emerald-600
                    "
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live
                  </span>

                  <span className="hidden text-[9px] uppercase tracking-[0.12em] text-black/25 sm:inline">
                    Current location
                  </span>
                </div>

                <h1
                  className="
                    mt-1.5
                    truncate
                    text-2xl
                    font-bold
                    tracking-tight
                    text-[#171717]
                    sm:text-3xl
                  "
                >
                  {city}
                </h1>

                <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-black/45 sm:text-sm">
                  <Globe2
                    size={13}
                    strokeWidth={1.7}
                  />

                  {region || "Location detected"}
                </p>
              </div>
            </div>

            {/* Time */}

            <div className="flex items-center gap-2 sm:gap-3">
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-indigo-50
                  to-blue-50
                  text-indigo-500
                "
              >
                <Clock3
                  size={17}
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-black/30">
                  Local time
                </p>

                <p className="mt-0.5 text-sm font-semibold text-[#171717] sm:text-base">
                  {formatTime()}
                </p>
              </div>

              <div className="mx-1 hidden h-8 w-px bg-black/[0.07] sm:block" />

              <div className="hidden items-center gap-2 sm:flex">
                <CalendarDays
                  size={14}
                  className="text-black/30"
                />

                <span className="text-xs font-medium text-black/45">
                  {formatDate()}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile date */}

          <div className="relative mt-4 flex items-center gap-2 border-t border-black/[0.05] pt-3 sm:hidden">
            <CalendarDays
              size={13}
              className="text-black/30"
            />

            <span className="text-[11px] text-black/40">
              {formatDate()}
            </span>

            {timezone &&
              timezone !== "auto" && (
                <>
                  <span className="text-black/15">
                    •
                  </span>

                  <span className="truncate text-[10px] text-black/30">
                    {timezone}
                  </span>
                </>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
```
