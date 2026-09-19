
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Droplets,
  Wind,
  Eye,
  Sunrise,
  Sunset,
  Gauge,
  CloudDrizzle,
} from "lucide-react";

function MainWeather({ location, weather, unit }) {
  if (!weather?.current) {
    return (
      <section className="w-full pb-8">
        <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="h-[430px] animate-pulse rounded-[30px] bg-black/[0.05]" />
          <div className="h-[430px] animate-pulse rounded-[30px] bg-black/[0.05]" />
        </div>
      </section>
    );
  }

  const current = weather.current;
  const daily = weather.daily;

  const temperature = Math.round(
    current.temperature_2m
  );

  const feelsLike = Math.round(
    current.apparent_temperature
  );

  const humidity =
    current.relative_humidity_2m ?? 0;

  const wind = Math.round(
    current.wind_speed_10m ?? 0
  );

  const cloudCover =
    current.cloud_cover ?? 0;

  const precipitation =
    current.precipitation ?? 0;

  const pressure =
    Math.round(current.pressure_msl ?? 0);

  const visibility =
    weather.hourly?.visibility?.[0] != null
      ? Math.round(
          weather.hourly.visibility[0] / 1000
        )
      : null;

  const weatherInfo = getWeatherInfo(
    current.weather_code,
    current.is_day
  );

  const WeatherIcon = weatherInfo.icon;

  const sunrise = formatTime(
    daily?.sunrise?.[0]
  );

  const sunset = formatTime(
    daily?.sunset?.[0]
  );

  const isDay = current.is_day === 1;

  return (
    <section className="w-full pb-8">
      <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        {/* Current Weather */}

        <div
          className={`
            relative
            min-h-[430px]
            overflow-hidden
            rounded-[30px]
            p-6
            text-white
            shadow-[0_20px_60px_rgba(0,0,0,0.12)]
            sm:p-8
            ${
              isDay
                ? "bg-gradient-to-br from-[#171717] via-[#20272b] to-[#34454d]"
                : "bg-gradient-to-br from-[#101114] via-[#171827] to-[#20243b]"
            }
          `}
        >
          {/* Glow */}

          <div
            className={`
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-64
              w-64
              rounded-full
              blur-3xl
              ${
                isDay
                  ? "bg-amber-300/10"
                  : "bg-indigo-400/10"
              }
            `}
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-24
              left-1/3
              h-56
              w-56
              rounded-full
              bg-sky-400/10
              blur-3xl
            "
          />

          {/* Decorative rings */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/[0.07]" />

          {/* Header */}

          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                  Current Weather
                </p>
              </div>

              <p className="mt-2 text-xs text-white/45">
                {location?.name ||
                  "Current location"}{" "}
                · Updated{" "}
                {formatTime(current.time)}
              </p>
            </div>

            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                border
                border-white/10
                bg-white/[0.07]
                shadow-lg
                backdrop-blur-xl
              "
            >
              <WeatherIcon
                size={30}
                strokeWidth={1.2}
                className={
                  isDay
                    ? "text-amber-200"
                    : "text-indigo-200"
                }
              />
            </div>
          </div>

          {/* Temperature */}

          <div className="relative mt-10 flex items-end gap-4">
            <div className="flex items-start">
              <span className="text-[86px] font-extralight leading-[0.8] tracking-[-0.08em] sm:text-[112px]">
                {temperature}
              </span>

              <span className="ml-2 mt-1 text-3xl font-light text-white/50">
                °
              </span>
            </div>

            <div className="pb-1 sm:pb-2">
              <p className="text-lg font-semibold sm:text-xl">
                {weatherInfo.label}
              </p>

              <p className="mt-1 text-xs text-white/45">
                Feels like {feelsLike}°
              </p>
            </div>
          </div>

          {/* Main stats */}

          <div className="relative mt-10 grid grid-cols-3 gap-2.5">
            <WeatherStat
              icon={<Droplets size={15} />}
              label="Humidity"
              value={`${humidity}%`}
              accent="blue"
            />

            <WeatherStat
              icon={<Wind size={15} />}
              label="Wind"
              value={`${wind} km/h`}
              accent="cyan"
            />

            <WeatherStat
              icon={<Cloud size={15} />}
              label="Cloud"
              value={`${cloudCover}%`}
              accent="violet"
            />
          </div>

          {/* Sun details */}

          <div className="relative mt-2.5 grid grid-cols-2 gap-2.5">
            <WeatherTime
              icon={<Sunrise size={17} />}
              label="Sunrise"
              value={sunrise}
            />

            <WeatherTime
              icon={<Sunset size={17} />}
              label="Sunset"
              value={sunset}
            />
          </div>
        </div>

        {/* Weather Overview */}

        <div
          className="
            relative
            min-h-[430px]
            overflow-hidden
            rounded-[30px]
            border
            border-black/[0.07]
            bg-gradient-to-br
            from-[#f2f3ee]
            via-[#e9ece9]
            to-[#dfe8eb]
            shadow-[0_15px_45px_rgba(0,0,0,0.06)]
          "
        >
          {/* Map decoration */}

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-[8%] top-[20%] h-40 w-40 rounded-full border border-black/[0.07]" />

            <div className="absolute left-[30%] top-[38%] h-52 w-52 rounded-full border border-black/[0.06]" />

            <div className="absolute right-[-10%] top-[5%] h-80 w-80 rounded-full border border-black/[0.06]" />

            <div className="absolute left-0 top-[48%] h-px w-full rotate-[-8deg] bg-black/[0.07]" />

            <div className="absolute left-0 top-[66%] h-px w-full rotate-[5deg] bg-black/[0.07]" />

            <div className="absolute left-[50%] top-0 h-full w-px rotate-[12deg] bg-black/[0.05]" />
          </div>

          {/* Header */}

          <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/35">
                Weather Overview
              </p>

              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#171717]">
                {location?.name ||
                  "Current Location"}
              </h2>

              <p className="mt-1 text-xs text-black/40">
                Live atmospheric conditions
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/[0.07] bg-white/70 shadow-sm backdrop-blur-xl">
              <WeatherIcon
                size={19}
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Center condition */}

          <div className="absolute left-1/2 top-[45%] z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute -inset-10 rounded-full border border-black/[0.06]" />

            <div className="absolute -inset-20 rounded-full border border-black/[0.035]" />

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-[#171717]
                text-white
                shadow-2xl
              "
            >
              <WeatherIcon
                size={30}
                strokeWidth={1.3}
              />
            </div>
          </div>

          {/* Location label */}

          <div className="absolute left-1/2 top-[calc(45%+62px)] z-10 -translate-x-1/2">
            <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-black/[0.08] bg-white/80 px-4 py-2 text-xs font-semibold text-[#171717] shadow-sm backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

              {weatherInfo.label}
            </div>
          </div>

          {/* Bottom metrics */}

          <div className="absolute bottom-5 left-5 right-5 z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <MiniMetric
              icon={<Droplets size={13} />}
              label="Rain"
              value={`${precipitation} mm`}
            />

            <MiniMetric
              icon={<Eye size={13} />}
              label="Visibility"
              value={
                visibility != null
                  ? `${visibility} km`
                  : "--"
              }
            />

            <MiniMetric
              icon={<Gauge size={13} />}
              label="Pressure"
              value={
                pressure
                  ? `${pressure}`
                  : "--"
              }
            />

            <MiniMetric
              icon={<Wind size={13} />}
              label="Wind"
              value={`${wind} km/h`}
            />
          </div>

          {/* Unit badge */}

          <div className="absolute right-6 top-[105px] rounded-full border border-black/[0.07] bg-white/65 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-black/40 backdrop-blur-xl">
            °{unit}
          </div>
        </div>
      </div>
    </section>
  );
}

function WeatherStat({
  icon,
  label,
  value,
  accent,
}) {
  const accentClasses = {
    blue: "bg-blue-400/10 text-blue-200",
    cyan: "bg-cyan-400/10 text-cyan-200",
    violet: "bg-violet-400/10 text-violet-200",
  };

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.055] p-3 backdrop-blur-xl transition hover:bg-white/[0.08]">
      <div className="flex items-center gap-2">
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
            accentClasses[accent]
          }`}
        >
          {icon}
        </div>

        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
          {label}
        </span>
      </div>

      <p className="mt-2 text-sm font-semibold">
        {value}
      </p>
    </div>
  );
}

function WeatherTime({
  icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.055] p-3 backdrop-blur-xl">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-300/10 text-amber-200">
        {icon}
      </div>

      <div>
        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
          {label}
        </p>

        <p className="mt-1 text-xs font-medium">
          {value}
        </p>
      </div>
    </div>
  );
}

function MiniMetric({
  icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-black/[0.06] bg-white/65 px-3 py-2.5 backdrop-blur-xl">
      <div className="flex items-center gap-1.5 text-black/35">
        {icon}

        <span className="text-[8px] font-semibold uppercase tracking-[0.1em]">
          {label}
        </span>
      </div>

      <p className="mt-1 text-xs font-semibold text-[#171717]">
        {value}
      </p>
    </div>
  );
}

function getWeatherInfo(code, isDay) {
  if (code === 0) {
    return {
      label: isDay ? "Clear Sky" : "Clear Night",
      icon: Sun,
    };
  }

  if (code === 1) {
    return {
      label: "Mainly Clear",
      icon: CloudSun,
    };
  }

  if (code === 2) {
    return {
      label: "Partly Cloudy",
      icon: CloudSun,
    };
  }

  if (code === 3) {
    return {
      label: "Overcast",
      icon: Cloud,
    };
  }

  if ([45, 48].includes(code)) {
    return {
      label: "Foggy",
      icon: Cloud,
    };
  }

  if ([51, 53, 55].includes(code)) {
    return {
      label: "Drizzle",
      icon: CloudDrizzle,
    };
  }

  if ([56, 57].includes(code)) {
    return {
      label: "Freezing Drizzle",
      icon: CloudDrizzle,
    };
  }

  if ([61, 63, 65].includes(code)) {
    return {
      label: "Rain",
      icon: CloudRain,
    };
  }

  if ([66, 67].includes(code)) {
    return {
      label: "Freezing Rain",
      icon: CloudRain,
    };
  }

  if ([71, 73, 75, 77].includes(code)) {
    return {
      label: "Snow",
      icon: Cloud,
    };
  }

  if ([80, 81, 82].includes(code)) {
    return {
      label: "Rain Showers",
      icon: CloudRain,
    };
  }

  if ([85, 86].includes(code)) {
    return {
      label: "Snow Showers",
      icon: Cloud,
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      label: "Thunderstorm",
      icon: CloudLightning,
    };
  }

  return {
    label: "Cloudy",
    icon: Cloud,
  };
}

function formatTime(value) {
  if (!value) return "--:--";

  try {
    return new Date(value).toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  } catch {
    return "--:--";
  }
}

export default MainWeather;
