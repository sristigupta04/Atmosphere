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
} from "lucide-react";

function MainWeather({ location, weather, unit }) {
  if (!weather) {
    return (
      <section className="w-full bg-[#f7f7f3] pb-8">
        <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1.15fr_0.85fr]">

          <div className="h-[420px] animate-pulse rounded-[28px] bg-black/5" />

          <div className="h-[420px] animate-pulse rounded-[28px] bg-black/5" />

        </div>
      </section>
    );
  }

  const current = weather.current;
  const daily = weather.daily;

  const temperature = Math.round(current.temperature_2m);
  const feelsLike = Math.round(current.apparent_temperature);

  const humidity = current.relative_humidity_2m;
  const wind = Math.round(current.wind_speed_10m);
  const cloudCover = current.cloud_cover;

  const precipitation = current.precipitation;

  const visibility =
    weather.hourly?.visibility?.[0]
      ? Math.round(weather.hourly.visibility[0] / 1000)
      : null;

  const weatherInfo = getWeatherInfo(
    current.weather_code,
    current.is_day
  );

  const WeatherIcon = weatherInfo.icon;

  const sunrise = formatTime(daily.sunrise?.[0]);
  const sunset = formatTime(daily.sunset?.[0]);

  return (
    <section className="w-full bg-[#f7f7f3] pb-8">
      <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">

        {/* Current Weather Card */}
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#171717] p-6 text-white sm:p-8">

          {/* Decorative circles */}
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />

          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

          {/* Header */}
          <div className="relative flex items-start justify-between">

            <div>

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Current Weather
              </p>

              <p className="mt-2 text-sm text-white/60">
                {location?.name || "Current location"} · Updated{" "}
                {formatTime(current.time)}
              </p>

            </div>

            <WeatherIcon
              size={44}
              strokeWidth={1.2}
              className="text-white/80"
            />

          </div>

          {/* Temperature */}
          <div className="relative mt-12 flex items-end gap-5">

            <div className="text-[92px] font-light leading-none tracking-[-0.07em] sm:text-[120px]">
              {temperature}°
            </div>

            <div className="pb-3">

              <p className="text-xl font-medium">
                {weatherInfo.label}
              </p>

              <p className="mt-1 text-sm text-white/45">
                Feels like {feelsLike}°
              </p>

            </div>

          </div>

          {/* Stats */}
          <div className="relative mt-12 grid grid-cols-3 gap-3">

            <WeatherStat
              icon={<Droplets size={17} />}
              label="Humidity"
              value={`${humidity}%`}
            />

            <WeatherStat
              icon={<Wind size={17} />}
              label="Wind"
              value={`${wind} km/h`}
            />

            <WeatherStat
              icon={<Eye size={17} />}
              label="Cloud Cover"
              value={`${cloudCover}%`}
            />

          </div>

          {/* Sunrise / Sunset */}
          <div className="relative mt-4 grid grid-cols-2 gap-3">

            <WeatherTime
              icon={<Sunrise size={18} />}
              label="Sunrise"
              value={sunrise}
            />

            <WeatherTime
              icon={<Sunset size={18} />}
              label="Sunset"
              value={sunset}
            />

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

          {/* Header */}
          <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">

            <div>

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/40">
                Weather Map
              </p>

              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                Current Conditions
              </h2>

            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70">
              <Cloud
                size={17}
                strokeWidth={1.8}
              />
            </div>

          </div>

          {/* Location Marker */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">

            <div className="absolute -inset-7 rounded-full border border-black/10" />

            <div className="absolute -inset-14 rounded-full border border-black/5" />

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-white shadow-xl">

              <WeatherIcon
                size={19}
                strokeWidth={1.5}
              />

            </div>

          </div>

          {/* Location Name */}
          <div className="absolute left-1/2 top-[calc(50%+45px)] z-10 -translate-x-1/2">

            <div className="whitespace-nowrap rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-medium backdrop-blur">
              {location?.name || "Current Location"}
            </div>

          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 p-4 backdrop-blur">

            <div>

              <p className="text-sm font-medium">
                {weatherInfo.label}
              </p>

              <p className="mt-1 text-xs text-black/40">
                Precipitation: {precipitation} mm
              </p>

            </div>

            <div className="text-right">

              <p className="font-mono text-sm">
                {temperature}°
              </p>

              <p className="text-[10px] uppercase tracking-wider text-black/35">
                {unit}
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

/* -------------------------------- */
/* Small Components                 */
/* -------------------------------- */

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

function WeatherTime({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4">

      <div className="text-white/50">
        {icon}
      </div>

      <div>

        <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
          {label}
        </p>

        <p className="mt-1 text-sm">
          {value}
        </p>

      </div>

    </div>
  );
}

/* -------------------------------- */
/* Weather Code                     */
/* -------------------------------- */

function getWeatherInfo(code, isDay) {
  if (code === 0) {
    return {
      label: isDay ? "Clear Sky" : "Clear Night",
      icon: Sun,
    };
  }

  if (code === 1 || code === 2) {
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

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      label: "Drizzle",
      icon: CloudRain,
    };
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return {
      label: "Rain",
      icon: CloudRain,
    };
  }

  if ([80, 81, 82].includes(code)) {
    return {
      label: "Rain Showers",
      icon: CloudRain,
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

/* -------------------------------- */
/* Time Formatter                   */
/* -------------------------------- */

function formatTime(value) {
  if (!value) return "--:--";

  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default MainWeather;