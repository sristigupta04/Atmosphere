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

  return directions[Math.round(degrees / 45) % 8];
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

function getMetricLevel(label, value) {
  if (value == null) return "";

  if (label === "Humidity") {
    if (value >= 75) return "High";
    if (value >= 45) return "Comfortable";
    return "Low";
  }

  if (label === "Cloud Cover") {
    if (value >= 75) return "Overcast";
    if (value >= 40) return "Partly cloudy";
    return "Mostly clear";
  }

  if (label === "UV Index") {
    if (value >= 8) return "Very high";
    if (value >= 6) return "High";
    if (value >= 3) return "Moderate";
    return "Low";
  }

  return "";
}

function WeatherDetails({ weather, unit }) {
  if (!weather?.current) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-3 w-24 animate-pulse rounded-full bg-black/5" />

          <div className="mt-2 h-8 w-52 animate-pulse rounded-lg bg-black/5" />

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

  const foundHourlyIndex =
    hourly?.time?.findIndex(
      (time) => time >= current.time
    ) ?? -1;

  const hourlyIndex =
    foundHourlyIndex >= 0 ? foundHourlyIndex : 0;

  const visibility =
    hourly?.visibility?.[hourlyIndex];

  const uvIndex =
    hourly?.uv_index?.[hourlyIndex];

  const rainProbability =
    hourly?.precipitation_probability?.[hourlyIndex];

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
      sub: getMetricLevel(
        "Cloud Cover",
        current.cloud_cover
      ) || "coverage",
      Icon: Cloud,
    },
    {
      label: "Precipitation",
      value:
        current.precipitation != null
          ? `${Number(current.precipitation).toFixed(1)} mm`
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
      value: getWindDirection(
        current.wind_direction_10m
      ),
      sub:
        current.wind_direction_10m != null
          ? `${Math.round(
              current.wind_direction_10m
            )}°`
          : "direction",
      Icon: Compass,
    },
    {
      label: "Humidity",
      value:
        current.relative_humidity_2m != null
          ? `${Math.round(
              current.relative_humidity_2m
            )}%`
          : "--",
      sub:
        getMetricLevel(
          "Humidity",
          current.relative_humidity_2m
        ) || "relative",
      Icon: Droplets,
    },
    {
      label: "UV Index",
      value:
        uvIndex != null
          ? Number(uvIndex).toFixed(1)
          : "--",
      sub:
        getMetricLevel("UV Index", uvIndex) ||
        "current",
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
        rainProbability != null
          ? `${Math.round(rainProbability)}%`
          : "--",
      sub: "next hour",
      Icon: Umbrella,
    },
    {
      label: "Rain",
      value:
        current.rain != null
          ? `${Number(current.rain).toFixed(1)} mm`
          : "--",
      sub: "current",
      Icon: CloudRain,
    },
  ];

  const sunrise = daily?.sunrise?.[0];
  const sunset = daily?.sunset?.[0];

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/30">
              Live Conditions
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              Weather Details
            </h2>
          </div>

          <span className="hidden rounded-full border border-black/[0.06] bg-white px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-black/35 sm:block">
            12 Metrics
          </span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

          {details.map((item) => {
            const Icon = item.Icon;

            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/10 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-start justify-between">
                  <p className="text-[11px] text-black/40">
                    {item.label}
                  </p>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f3ef] transition-all duration-200 group-hover:bg-[#171717] group-hover:text-white">
                    <Icon
                      size={16}
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-2xl font-semibold tracking-tight text-[#171717]">
                    {item.value}
                  </p>

                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.13em] text-black/30">
                    {item.sub}
                  </p>
                </div>

                <div className="absolute -bottom-8 -right-8 h-20 w-20 rounded-full bg-black/[0.02] blur-2xl transition group-hover:bg-black/[0.04]" />
              </div>
            );
          })}

        </div>

        {/* Sun Information */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">

          <SunCard
            type="Sunrise"
            value={formatTime(sunrise)}
            Icon={Sunrise}
          />

          <SunCard
            type="Sunset"
            value={formatTime(sunset)}
            Icon={Sunset}
          />

        </div>

        {/* Quick Overview */}
        <div className="mt-3 rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-6">

          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Atmospheric Snapshot
              </p>

              <h3 className="mt-1 text-base font-semibold">
                Current Conditions
              </h3>
            </div>

            <div className="hidden rounded-full bg-[#f5f5f1] px-3 py-1.5 sm:block">
              <span className="font-mono text-[8px] uppercase tracking-wider text-black/35">
                Live
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">

            <OverviewItem
              label="Temperature"
              value={
                current.temperature_2m != null
                  ? `${Math.round(
                      current.temperature_2m
                    )}°${unit}`
                  : "--"
              }
            />

            <OverviewItem
              label="Humidity"
              value={
                current.relative_humidity_2m != null
                  ? `${Math.round(
                      current.relative_humidity_2m
                    )}%`
                  : "--"
              }
            />

            <OverviewItem
              label="Pressure"
              value={
                current.pressure_msl != null
                  ? `${Math.round(
                      current.pressure_msl
                    )} hPa`
                  : "--"
              }
            />

            <OverviewItem
              label="Visibility"
              value={
                visibility != null
                  ? `${(
                      visibility / 1000
                    ).toFixed(1)} km`
                  : "--"
              }
            />

          </div>
        </div>

      </div>
    </section>
  );
}

function SunCard({
  type,
  value,
  Icon,
}) {
  return (
    <div className="group flex items-center justify-between rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef] transition group-hover:bg-[#171717] group-hover:text-white">
          <Icon
            size={21}
            strokeWidth={1.6}
          />
        </div>

        <div>
          <p className="text-xs text-black/40">
            {type}
          </p>

          <p className="mt-1 text-xl font-semibold tracking-tight">
            {value}
          </p>
        </div>
      </div>

      <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-black/25">
        Today
      </span>
    </div>
  );
}

function OverviewItem({
  label,
  value,
}) {
  return (
    <div className="rounded-xl bg-[#f7f7f3] px-4 py-3">
      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-black/25">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold">
        {value}
      </p>
    </div>
  );
}

export default WeatherDetails;