import {
  CloudSun,
  Droplets,
  Wind,
  Eye,
  Sunrise,
  Sunset,
  Map,
  Navigation,
} from "lucide-react";

function MainWeather() {
  return (
    <section className="w-full bg-[#f7f7f3] pb-8">
      <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">

        {/* Current Weather Card */}
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#171717] p-6 text-white sm:p-8">

          {/* Decorative Circle */}
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

          {/* Top */}
          <div className="relative flex items-start justify-between">

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Current Weather
              </p>

              <p className="mt-2 text-sm text-white/60">
                Today · Updated just now
              </p>
            </div>

            <CloudSun
              size={42}
              strokeWidth={1.2}
              className="text-white/80"
            />

          </div>

          {/* Main Temperature */}
          <div className="relative mt-12 flex items-end gap-5">

            <div className="text-[92px] font-light leading-none tracking-[-0.07em] sm:text-[120px]">
              28°
            </div>

            <div className="pb-3">
              <p className="text-xl font-medium">
                Partly Cloudy
              </p>

              <p className="mt-1 text-sm text-white/45">
                Feels like 31°
              </p>
            </div>

          </div>

          {/* Weather Stats */}
          <div className="relative mt-12 grid grid-cols-3 gap-3">

            <WeatherStat
              icon={<Droplets size={17} />}
              label="Humidity"
              value="74%"
            />

            <WeatherStat
              icon={<Wind size={17} />}
              label="Wind"
              value="12 km/h"
            />

            <WeatherStat
              icon={<Eye size={17} />}
              label="Visibility"
              value="8 km"
            />

          </div>

          {/* Sunrise / Sunset */}
          <div className="relative mt-4 grid grid-cols-2 gap-3">

            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4">
              <Sunrise
                size={18}
                strokeWidth={1.7}
                className="text-white/60"
              />

              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
                  Sunrise
                </p>

                <p className="mt-1 text-sm">
                  05:42 AM
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4">
              <Sunset
                size={18}
                strokeWidth={1.7}
                className="text-white/60"
              />

              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
                  Sunset
                </p>

                <p className="mt-1 text-sm">
                  06:12 PM
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Weather Map Card */}
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-black/10 bg-[#e9e8e2]">

          {/* Map Background */}
          <div className="absolute inset-0 opacity-60">

            <div className="absolute left-[12%] top-[18%] h-40 w-40 rounded-full border border-black/10" />
            <div className="absolute left-[30%] top-[35%] h-52 w-52 rounded-full border border-black/10" />
            <div className="absolute right-[5%] top-[8%] h-72 w-72 rounded-full border border-black/10" />

            <div className="absolute left-0 top-[48%] h-px w-full rotate-[-8deg] bg-black/10" />
            <div className="absolute left-0 top-[65%] h-px w-full rotate-[5deg] bg-black/10" />
            <div className="absolute left-[50%] top-0 h-full w-px rotate-[12deg] bg-black/10" />

          </div>

          {/* Map Header */}
          <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/40">
                Weather Map
              </p>

              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                Precipitation
              </h2>
            </div>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur transition hover:bg-white"
            >
              <Map size={17} strokeWidth={1.8} />
            </button>

          </div>

          {/* Map Location */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">

            <div className="relative">

              <div className="absolute -inset-7 rounded-full border border-black/10" />
              <div className="absolute -inset-14 rounded-full border border-black/5" />

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-white shadow-xl">
                <Navigation
                  size={19}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              </div>

            </div>

          </div>

          {/* Map Bottom */}
          <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 p-4 backdrop-blur">

            <div>
              <p className="text-sm font-medium">
                Patna
              </p>

              <p className="mt-1 text-xs text-black/40">
                Light precipitation nearby
              </p>
            </div>

            <div className="text-right">
              <p className="font-mono text-sm">
                20%
              </p>

              <p className="text-[10px] uppercase tracking-wider text-black/35">
                Chance
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function WeatherStat({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-4">

      <div className="flex items-center gap-2 text-white/45">
        {icon}

        <span className="font-mono text-[9px] uppercase tracking-widest">
          {label}
        </span>
      </div>

      <p className="mt-3 text-sm font-medium">
        {value}
      </p>

    </div>
  );
}

export default MainWeather;