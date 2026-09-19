import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  CloudRain,
  CalendarDays,
  Umbrella,
} from "lucide-react";

function getAverage(values) {
  const valid = values?.filter(
    (value) => value != null && !Number.isNaN(value)
  );

  if (!valid?.length) return null;

  return (
    valid.reduce((sum, value) => sum + value, 0) /
    valid.length
  );
}

function formatDay(date, index) {
  if (!date) return "--";

  if (index === 0) return "Today";

  return new Date(`${date}T12:00:00`).toLocaleDateString(
    "en-US",
    {
      weekday: "short",
      month: "short",
      day: "numeric",
    }
  );
}

function ClimateInformation({ location, weather }) {
  if (!weather?.daily) {
    return (
      <section className="py-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-3xl bg-black/5 dark:bg-white/5"
            />
          ))}
        </div>
      </section>
    );
  }

  const { daily, hourly } = weather;

  const averageHigh = getAverage(
    daily.temperature_2m_max
  );

  const averageLow = getAverage(
    daily.temperature_2m_min
  );

  const averageWind = getAverage(
    daily.wind_speed_10m_max
  );

  const averageUV = getAverage(
    daily.uv_index_max
  );

  const averageHumidity = getAverage(
    hourly?.relative_humidity_2m
  );

  const totalRain =
    daily.precipitation_sum?.reduce(
      (sum, value) => sum + (value || 0),
      0
    ) || 0;

  const climateDays =
    daily.time?.map((date, index) => ({
      date,
      high: daily.temperature_2m_max?.[index],
      low: daily.temperature_2m_min?.[index],
      rain: daily.precipitation_sum?.[index],
      rainChance:
        daily.precipitation_probability_max?.[index],
      uv: daily.uv_index_max?.[index],
      wind: daily.wind_speed_10m_max?.[index],
    })) || [];

  const hottestDay = climateDays.reduce(
    (highest, day) => {
      if (day.high == null) return highest;

      if (!highest || day.high > highest.high) {
        return day;
      }

      return highest;
    },
    null
  );

  const wettestDay = climateDays.reduce(
    (wettest, day) => {
      if (day.rain == null) return wettest;

      if (!wettest || day.rain > wettest.rain) {
        return day;
      }

      return wettest;
    },
    null
  );

  const stats = [
    {
      label: "Avg High",
      value:
        averageHigh != null
          ? `${Math.round(averageHigh)}°`
          : "--",
      sub: "7-day average",
      Icon: Thermometer,
      iconClass:
        "bg-orange-500/10 text-orange-500",
    },
    {
      label: "Avg Low",
      value:
        averageLow != null
          ? `${Math.round(averageLow)}°`
          : "--",
      sub: "7-day average",
      Icon: Thermometer,
      iconClass:
        "bg-sky-500/10 text-sky-500",
    },
    {
      label: "Humidity",
      value:
        averageHumidity != null
          ? `${Math.round(averageHumidity)}%`
          : "--",
      sub: "forecast period",
      Icon: Droplets,
      iconClass:
        "bg-cyan-500/10 text-cyan-500",
    },
    {
      label: "Avg Wind",
      value:
        averageWind != null
          ? `${Math.round(averageWind)}`
          : "--",
      sub: "km/h",
      Icon: Wind,
      iconClass:
        "bg-violet-500/10 text-violet-500",
    },
  ];

  return (
    <section className="py-8 sm:py-10">
      <div>
        {/* Header */}
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35 dark:text-white/35">
                Climate
              </p>
            </div>

            <h2 className="mt-1 text-2xl font-bold tracking-tight">
              Climate Information
            </h2>

            <p className="mt-1 max-w-xl text-sm text-black/40 dark:text-white/40">
              Forecast climate conditions for{" "}
              <span className="font-medium text-black/65 dark:text-white/65">
                {location?.name || "this location"}
              </span>
              .
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-black/5 bg-white px-3 py-1.5 text-[10px] text-black/45 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white/45 sm:self-auto">
            <CalendarDays size={13} />
            7 DAY OUTLOOK
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.Icon;

            return (
              <div
                key={item.label}
                className="group rounded-3xl border border-black/5 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.045]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.iconClass}`}
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </div>

                  <span className="text-[9px] text-black/20 dark:text-white/20">
                    AVG
                  </span>
                </div>

                <p className="mt-5 text-2xl font-bold tracking-tight">
                  {item.value}
                </p>

                <p className="mt-1 text-xs font-medium text-black/50 dark:text-white/50">
                  {item.label}
                </p>

                <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-black/25 dark:text-white/25">
                  {item.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlights */}
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-orange-500/10 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-5 shadow-sm dark:border-orange-400/10 dark:from-orange-500/10 dark:via-white/[0.04] dark:to-amber-500/5">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-400/10 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                  <Sun size={21} />
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/35 dark:text-white/35">
                    Warmest Forecast
                  </p>

                  <p className="mt-1 text-xl font-bold">
                    {hottestDay?.high != null
                      ? `${Math.round(hottestDay.high)}°`
                      : "--"}
                  </p>
                </div>
              </div>

              {hottestDay && (
                <p className="text-xs text-black/35 dark:text-white/35">
                  {formatDay(
                    hottestDay.date,
                    climateDays.indexOf(hottestDay)
                  )}
                </p>
              )}
            </div>

            <p className="relative mt-4 text-xs leading-5 text-black/45 dark:text-white/45">
              Highest expected temperature during
              the current forecast period.
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-cyan-500/10 bg-gradient-to-br from-cyan-50 via-white to-sky-50 p-5 shadow-sm dark:border-cyan-400/10 dark:from-cyan-500/10 dark:via-white/[0.04] dark:to-sky-500/5">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">
                  <CloudRain size={21} />
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/35 dark:text-white/35">
                    Wettest Forecast
                  </p>

                  <p className="mt-1 text-xl font-bold">
                    {wettestDay?.rain != null
                      ? `${wettestDay.rain.toFixed(1)} mm`
                      : "--"}
                  </p>
                </div>
              </div>

              {wettestDay && (
                <p className="text-xs text-black/35 dark:text-white/35">
                  {formatDay(
                    wettestDay.date,
                    climateDays.indexOf(wettestDay)
                  )}
                </p>
              )}
            </div>

            <p className="relative mt-4 text-xs leading-5 text-black/45 dark:text-white/45">
              Highest expected precipitation during
              the current forecast period.
            </p>
          </div>
        </div>

        {/* Daily table */}
        <div className="mt-3 overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.045]">
          <div className="flex items-center justify-between border-b border-black/5 px-5 py-4 dark:border-white/10 sm:px-6">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30 dark:text-white/30">
                Forecast Climate
              </p>

              <h3 className="mt-1 text-base font-bold">
                Daily Climate Outlook
              </h3>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black/[0.03] text-black/35 dark:bg-white/5 dark:text-white/35">
              <CalendarDays size={17} />
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="grid grid-cols-6 border-b border-black/5 px-6 py-3 dark:border-white/10">
              {[
                "Day",
                "High",
                "Low",
                "Rain",
                "Chance",
                "UV",
              ].map((label) => (
                <p
                  key={label}
                  className="font-mono text-[8px] uppercase tracking-wider text-black/30 dark:text-white/30"
                >
                  {label}
                </p>
              ))}
            </div>

            {climateDays.map((day, index) => (
              <div
                key={day.date}
                className={`grid grid-cols-6 items-center px-6 py-3.5 transition hover:bg-black/[0.02] dark:hover:bg-white/[0.025] ${
                  index !== climateDays.length - 1
                    ? "border-b border-black/5 dark:border-white/10"
                    : ""
                }`}
              >
                <p
                  className={`text-xs ${
                    index === 0
                      ? "font-bold"
                      : "font-medium"
                  }`}
                >
                  {formatDay(day.date, index)}
                </p>

                <p className="text-sm font-bold">
                  {day.high != null
                    ? `${Math.round(day.high)}°`
                    : "--"}
                </p>

                <p className="text-sm text-black/40 dark:text-white/40">
                  {day.low != null
                    ? `${Math.round(day.low)}°`
                    : "--"}
                </p>

                <p className="text-sm text-cyan-600 dark:text-cyan-400">
                  {day.rain != null
                    ? `${day.rain.toFixed(1)} mm`
                    : "--"}
                </p>

                <p className="text-sm text-black/50 dark:text-white/50">
                  {day.rainChance != null
                    ? `${Math.round(day.rainChance)}%`
                    : "--"}
                </p>

                <p className="text-sm text-black/50 dark:text-white/50">
                  {day.uv != null
                    ? day.uv.toFixed(1)
                    : "--"}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile */}
          <div className="space-y-2 p-3 md:hidden">
            {climateDays.map((day, index) => (
              <div
                key={day.date}
                className="rounded-2xl bg-black/[0.025] p-4 dark:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold">
                      {formatDay(day.date, index)}
                    </p>

                    <p className="mt-1 text-[10px] text-black/30 dark:text-white/30">
                      Climate outlook
                    </p>
                  </div>

                  <p className="text-xl font-bold">
                    {day.high != null
                      ? `${Math.round(day.high)}°`
                      : "--"}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2 border-t border-black/5 pt-3 dark:border-white/10">
                  <MiniValue
                    label="Low"
                    value={
                      day.low != null
                        ? `${Math.round(day.low)}°`
                        : "--"
                    }
                  />

                  <MiniValue
                    label="Rain"
                    value={
                      day.rain != null
                        ? `${day.rain.toFixed(1)}`
                        : "--"
                    }
                  />

                  <MiniValue
                    label="Chance"
                    value={
                      day.rainChance != null
                        ? `${Math.round(day.rainChance)}%`
                        : "--"
                    }
                  />

                  <MiniValue
                    label="UV"
                    value={
                      day.uv != null
                        ? day.uv.toFixed(1)
                        : "--"
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total rain */}
        <div className="relative mt-3 overflow-hidden rounded-3xl bg-gradient-to-r from-[#151719] to-[#24282b] p-5 text-white shadow-lg">
          <div className="absolute -right-10 -top-16 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <Umbrella size={18} />
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/35">
                  Total Forecast Rain
                </p>

                <p className="mt-1 text-lg font-bold">
                  {totalRain.toFixed(1)} mm
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-white/35">
                Avg UV
              </p>

              <p className="mt-1 text-sm font-semibold">
                {averageUV != null
                  ? averageUV.toFixed(1)
                  : "--"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniValue({ label, value }) {
  return (
    <div>
      <p className="font-mono text-[7px] uppercase tracking-wider text-black/25 dark:text-white/25">
        {label}
      </p>

      <p className="mt-1 text-xs font-semibold">
        {value}
      </p>
    </div>
  );
}

export default ClimateInformation;