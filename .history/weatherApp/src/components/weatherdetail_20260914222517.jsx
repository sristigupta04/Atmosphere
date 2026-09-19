import {
  Thermometer,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Sun,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Umbrella,
  Compass,
} from "lucide-react";

function getWindDirection(degrees) {
  if (degrees == null) return "--";

  const directions = [
    "N",
    "NE",
    "E",
    "SE",
    "S",
    "SW",
    "W",
    "NW",
  ];

  const index = Math.round(degrees / 45) % 8;

  return directions[index];
}

function formatTime(value) {
  if (!value) return "--";

  const time = value.split("T")[1];

  if (!time) return "--";

  const [hourString, minute] = time.split(":");

  const hour = Number(hourString);

  if (Number.isNaN(hour)) return "--";

  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour}:${minute} ${suffix}`;
}

function WeatherDetails({ weather, unit }) {
  if (!weather?.current) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-black/5" />

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="h-32 animate-pulse rounded-[22px] bg-white"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const current = weather.current;
  const hourly = weather.hourly;
  const daily = weather.daily;

  const currentHourIndex = hourly?.time?.findIndex(
    (time) => time >= current.time
  );

  const hourlyIndex =
    currentHourIndex >= 0 ? currentHourIndex : 0;

  const visibility = hourly?.visibility?.[hourlyIndex];
  const uvIndex = hourly?.uv_index?.[hourlyIndex];

  const details = [
    {
      label: "Temperature",
      value:
        current.temperature_2m != null
          ? `${Math.round(current.temperature_2m)}°`
          : "--",
      sub: `°${unit}`,
      Icon: Thermometer,
    },
    {
      label: "Feels Like",
      value:
        current.apparent_temperature != null
          ? `${Math.round(current.apparent_temperature)}°`
          : "--",
      sub: `°${unit}`,
      Icon: Thermometer,
    },
    {
      label: "Cloud Cover",
      value:
        current.cloud_cover != null
          ? `${Math.round(current.cloud_cover)}%`
          : "--",
      sub: "coverage",
      Icon: Cloud,
    },
    {
      label: "Precipitation",
      value:
        current.precipitation != null
          ? `${current.precipitation.toFixed(1)} mm`
          : "--",
      sub: "current",
      Icon: CloudRain,
    },
    {
      label: "Wind",
      value:
        current.wind_speed_10m != null
          ? `${Math.round(current.wind_speed_10m)}`
          : "--",
      sub: "km/h",
      Icon: Wind,
    },
    {
      label: "Wind Direction",
      value: getWindDirection(current.wind_direction_10m),
      sub:
        current.wind_direction_10m != null
          ? `${Math.round(current.wind_direction_10m)}°`
          : "direction",
      Icon: Compass,
    },
    {
      label: "Humidity",
      value:
        current.relative_humidity_2m != null
          ? `${Math.round(current.relative_humidity_2m)}%`
          : "--",
      sub: "relative",
      Icon: Droplets,
    },
    {
      label: "UV Index",
      value:
        uvIndex != null
          ? uvIndex.toFixed(1)
          : "--",
      sub: "current",
      Icon: Sun,
    },
    {
      label: "Visibility",
      value:
        visibility != null
          ? `${(visibility / 1000).toFixed(1)}`
          : "--",
      sub: "km",
      Icon: Eye,
    },
    {
      label: "Pressure",
      value:
        current.pressure_msl != null
          ? `${Math.round(current.pressure_msl)}`
          : "--",
      sub: "hPa",
      Icon: Gauge,
    },
    {
      label: "Rain Chance",
      value:
        hourly?.precipitation_probability?.[hourlyIndex] != null
          ? `${Math.round(
              hourly.precipitation_probability[hourlyIndex]
            )}%`
          : "--",
      sub: "next hour",
      Icon: Umbrella,
    },
    {
      label: "Rain",
      value:
        current.rain != null
          ? `${current.rain.toFixed(1)} mm`
          : "--",
      sub: "current",
      Icon: CloudRain,
    },
  ];

  const sunrise = daily?.sunrise?.[0];
  const sunset = daily?.sunset?.[0];

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
            Conditions
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Weather Details
          </h2>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {details.map((item) => {
            const Icon = item.Icon;

            return (
              <div
                key={item.label}
                className="rounded-[22px] border border-black/5 bg-white p-5"
              >
                <div className="flex items-start justify-between">
                  <p className="text-xs text-black/45">
                    {item.label}
                  </p>

                  <Icon
                    size={18}
                    strokeWidth={1.7}
                    className="text-black/30"
                  />
                </div>

                <div className="mt-7">
                  <p className="text-2xl font-semibold tracking-tight text-[#171717]">
                    {item.value}
                  </p>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sun Information */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {/* Sunrise */}
          <div className="flex items-center justify-between rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef]">
                <Sunrise
                  size={21}
                  strokeWidth={1.7}
                  className="text-[#171717]"
                />
              </div>

              <div>
                <p className="text-xs text-black/40">
                  Sunrise
                </p>

                <p className="mt-1 text-xl font-semibold text-[#171717]">
                  {formatTime(sunrise)}
                </p>
              </div>
            </div>

            <span className="font-mono text-[9px] uppercase tracking-wider text-black/25">
              Today
            </span>
          </div>

          {/* Sunset */}
          <div className="flex items-center justify-between rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef]">
                <Sunset
                  size={21}
                  strokeWidth={1.7}
                  className="text-[#171717]"
                />
              </div>

              <div>
                <p className="text-xs text-black/40">
                  Sunset
                </p>

                <p className="mt-1 text-xl font-semibold text-[#171717]">
                  {formatTime(sunset)}
                </p>
              </div>
            </div>

            <span className="font-mono text-[9px] uppercase tracking-wider text-black/25">
              Today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeatherDetails;