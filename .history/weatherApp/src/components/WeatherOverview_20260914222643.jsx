import {
  Thermometer,
  Droplets,
  Wind,
  Cloud,
  Umbrella,
  Sun,
} from "lucide-react";

function WeatherOverview({ weather, unit }) {
  if (!weather?.current || !weather?.hourly || !weather?.daily) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-black/5" />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-[22px] bg-white"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const { current, hourly, daily } = weather;

  const currentIndex = hourly.time.findIndex(
    (time) => time >= current.time
  );

  const index = currentIndex >= 0 ? currentIndex : 0;

  const currentTemperature = current.temperature_2m;

  const todayMax = daily.temperature_2m_max?.[0];
  const todayMin = daily.temperature_2m_min?.[0];

  const humidity = current.relative_humidity_2m;
  const wind = current.wind_speed_10m;
  const cloudCover = current.cloud_cover;

  const rainProbability =
    hourly.precipitation_probability?.[index];

  const precipitation =
    current.precipitation;

  const uv = hourly.uv_index?.[index];

  /*
   * Calculate temperature progress between today's
   * minimum and maximum.
   */
  let temperatureProgress = 50;

  if (
    todayMax != null &&
    todayMin != null &&
    todayMax !== todayMin &&
    currentTemperature != null
  ) {
    temperatureProgress =
      ((currentTemperature - todayMin) /
        (todayMax - todayMin)) *
      100;

    temperatureProgress = Math.max(
      0,
      Math.min(100, temperatureProgress)
    );
  }

  const overviewCards = [
    {
      label: "Temperature",
      value:
        currentTemperature != null
          ? `${Math.round(currentTemperature)}°`
          : "--",
      description:
        todayMax != null && todayMin != null
          ? `Today's range ${Math.round(
              todayMin
            )}° — ${Math.round(todayMax)}°`
          : "Today's temperature",
      Icon: Thermometer,
    },
    {
      label: "Humidity",
      value:
        humidity != null
          ? `${Math.round(humidity)}%`
          : "--",
      description:
        humidity >= 70
          ? "High moisture"
          : humidity >= 40
          ? "Comfortable"
          : "Dry air",
      Icon: Droplets,
    },
    {
      label: "Wind",
      value:
        wind != null
          ? `${Math.round(wind)}`
          : "--",
      description: "km/h",
      Icon: Wind,
    },
    {
      label: "Cloud Cover",
      value:
        cloudCover != null
          ? `${Math.round(cloudCover)}%`
          : "--",
      description:
        cloudCover >= 75
          ? "Mostly cloudy"
          : cloudCover >= 40
          ? "Partly cloudy"
          : "Mostly clear",
      Icon: Cloud,
    },
  ];

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
            At A Glance
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Weather Overview
          </h2>
        </div>

        {/* Main Overview */}
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">

          {/* Temperature Range */}
          <div className="rounded-[24px] border border-black/5 bg-[#171717] p-6 text-white sm:p-7">

            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  Today's Temperature
                </p>

                <div className="mt-3 flex items-end gap-2">
                  <span className="text-5xl font-semibold tracking-tight">
                    {currentTemperature != null
                      ? Math.round(currentTemperature)
                      : "--"}
                    °
                  </span>

                  <span className="pb-1 font-mono text-xs text-white/35">
                    {unit}
                  </span>
                </div>
              </div>

              <Thermometer
                size={22}
                strokeWidth={1.5}
                className="text-white/40"
              />
            </div>

            {/* Temperature Bar */}
            <div className="mt-10">

              <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-white/35">
                <span>
                  Low{" "}
                  {todayMin != null
                    ? `${Math.round(todayMin)}°`
                    : "--"}
                </span>

                <span>
                  High{" "}
                  {todayMax != null
                    ? `${Math.round(todayMax)}°`
                    : "--"}
                </span>
              </div>

              <div className="relative h-2 rounded-full bg-white/10">
                <div
                  className="absolute left-0 top-0 h-2 rounded-full bg-white/70"
                  style={{
                    width: `${temperatureProgress}%`,
                  }}
                />

                <div
                  className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-[#171717] bg-white"
                  style={{
                    left: `calc(${temperatureProgress}% - 8px)`,
                  }}
                />
              </div>
            </div>

            {/* Bottom Info */}
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                  Feels Like
                </p>

                <p className="mt-1 text-sm font-medium">
                  {current.apparent_temperature !=
                  null
                    ? `${Math.round(
                        current.apparent_temperature
                      )}°`
                    : "--"}
                </p>
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                  Rain Chance
                </p>

                <p className="mt-1 text-sm font-medium">
                  {rainProbability != null
                    ? `${Math.round(
                        rainProbability
                      )}%`
                    : "--"}
                </p>
              </div>

              <div className="hidden sm:block">
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                  Precipitation
                </p>

                <p className="mt-1 text-sm font-medium">
                  {precipitation != null
                    ? `${precipitation.toFixed(1)} mm`
                    : "--"}
                </p>
              </div>

            </div>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-2 gap-3">
            {overviewCards.map((item) => {
              const Icon = item.Icon;

              return (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-black/5 bg-white p-5"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-xs text-black/40">
                      {item.label}
                    </p>

                    <Icon
                      size={18}
                      strokeWidth={1.6}
                      className="text-black/25"
                    />
                  </div>

                  <p className="mt-7 text-2xl font-semibold tracking-tight text-[#171717]">
                    {item.value}
                  </p>

                  <p className="mt-1 text-[10px] text-black/35">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Timeline */}
        <div className="mt-3 rounded-[24px] border border-black/5 bg-white p-6">

          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Conditions
              </p>

              <h3 className="mt-1 text-base font-semibold text-[#171717]">
                Today's Weather Snapshot
              </h3>
            </div>

            <Sun
              size={20}
              strokeWidth={1.6}
              className="text-black/25"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">

            <div className="rounded-2xl bg-[#f7f7f3] p-4">
              <p className="font-mono text-[9px] uppercase tracking-wider text-black/30">
                Temperature
              </p>

              <p className="mt-2 text-lg font-semibold">
                {currentTemperature != null
                  ? `${Math.round(
                      currentTemperature
                    )}°`
                  : "--"}
              </p>
            </div>

            <div className="rounded-2xl bg-[#f7f7f3] p-4">
              <p className="font-mono text-[9px] uppercase tracking-wider text-black/30">
                Rain
              </p>

              <p className="mt-2 text-lg font-semibold">
                {rainProbability != null
                  ? `${Math.round(
                      rainProbability
                    )}%`
                  : "--"}
              </p>
            </div>

            <div className="rounded-2xl bg-[#f7f7f3] p-4">
              <p className="font-mono text-[9px] uppercase tracking-wider text-black/30">
                Wind
              </p>

              <p className="mt-2 text-lg font-semibold">
                {wind != null
                  ? `${Math.round(wind)}`
                  : "--"}
                <span className="ml-1 text-xs font-normal text-black/35">
                  km/h
                </span>
              </p>
            </div>

            <div className="rounded-2xl bg-[#f7f7f3] p-4">
              <p className="font-mono text-[9px] uppercase tracking-wider text-black/30">
                UV
              </p>

              <p className="mt-2 text-lg font-semibold">
                {uv != null
                  ? uv.toFixed(1)
                  : "--"}
              </p>
            </div>

          </div>

          {/* Mini timeline */}
          <div className="mt-6 flex items-center gap-2">

            <div className="h-1.5 w-1.5 rounded-full bg-[#171717]" />

            <div className="h-px flex-1 bg-black/10" />

            <div className="h-1.5 w-1.5 rounded-full bg-black/25" />

            <div className="h-px flex-1 bg-black/10" />

            <div className="h-1.5 w-1.5 rounded-full bg-black/15" />

            <div className="h-px flex-1 bg-black/10" />

            <div className="h-1.5 w-1.5 rounded-full bg-black/10" />

          </div>

          <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-wider text-black/25">
            <span>Now</span>
            <span>Later</span>
            <span>Evening</span>
            <span>Night</span>
          </div>
        </div>

        {/* Rain Notice */}
        <div className="mt-3 flex items-center gap-4 rounded-[22px] border border-black/5 bg-white p-5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3f3ef]">
            <Umbrella
              size={19}
              strokeWidth={1.6}
            />
          </div>

          <div>
            <p className="text-sm font-medium text-[#171717]">
              Precipitation outlook
            </p>

            <p className="mt-1 text-xs text-black/40">
              {rainProbability != null
                ? rainProbability >= 60
                  ? "There is a high chance of rain soon. Keep an umbrella nearby."
                  : rainProbability >= 30
                  ? "There is a moderate chance of rain. Conditions may change."
                  : "Low chance of rain. Outdoor conditions look relatively dry."
                : "Precipitation information is currently unavailable."}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default WeatherOverview;