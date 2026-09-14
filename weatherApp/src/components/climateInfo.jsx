import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Cloud,
  CalendarDays,
} from "lucide-react";

function getAverage(values) {
  const validValues = values?.filter(
    (value) => value != null
  );

  if (!validValues?.length) return null;

  return (
    validValues.reduce(
      (sum, value) => sum + value,
      0
    ) / validValues.length
  );
}

function formatMonth(date) {
  if (!date) return "--";

  return new Date(`${date}T12:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "short",
    }
  );
}

function ClimateInformation({ location, weather }) {
  if (!weather?.daily) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-52 animate-pulse rounded bg-black/5" />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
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

  const totalRain =
    daily.precipitation_sum?.reduce(
      (sum, value) => sum + (value || 0),
      0
    ) || 0;

  const averageHumidity = getAverage(
    hourly?.relative_humidity_2m
  );

  const climateStats = [
    {
      label: "Avg High",
      value:
        averageHigh != null
          ? `${Math.round(averageHigh)}°`
          : "--",
      sub: "7-day average",
      Icon: Thermometer,
    },
    {
      label: "Avg Low",
      value:
        averageLow != null
          ? `${Math.round(averageLow)}°`
          : "--",
      sub: "7-day average",
      Icon: Thermometer,
    },
    {
      label: "Avg Humidity",
      value:
        averageHumidity != null
          ? `${Math.round(averageHumidity)}%`
          : "--",
      sub: "forecast period",
      Icon: Droplets,
    },
    {
      label: "Avg Wind",
      value:
        averageWind != null
          ? `${Math.round(averageWind)}`
          : "--",
      sub: "km/h",
      Icon: Wind,
    },
  ];

  /*
   * Build a simple climate table from
   * the available 7-day forecast.
   */
  const climateDays = daily.time.map(
    (date, index) => ({
      date,

      high:
        daily.temperature_2m_max?.[index],

      low:
        daily.temperature_2m_min?.[index],

      rain:
        daily.precipitation_sum?.[index],

      uv:
        daily.uv_index_max?.[index],

      wind:
        daily.wind_speed_10m_max?.[index],
    })
  );

  const hottestDay = climateDays.reduce(
    (highest, day) => {
      if (
        day.high == null
      ) {
        return highest;
      }

      if (
        !highest ||
        day.high > highest.high
      ) {
        return day;
      }

      return highest;
    },
    null
  );

  const wettestDay = climateDays.reduce(
    (wettest, day) => {
      if (day.rain == null) {
        return wettest;
      }

      if (
        !wettest ||
        day.rain > wettest.rain
      ) {
        return day;
      }

      return wettest;
    },
    null
  );

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
            Climate
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Climate Information
          </h2>

          <p className="mt-2 max-w-xl text-sm text-black/40">
            A simple view of the expected climate
            conditions for{" "}
            <span className="font-medium text-black/60">
              {location?.name || "this location"}
            </span>{" "}
            over the current forecast period.
          </p>
        </div>

        {/* Climate Stats */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {climateStats.map((item) => {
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

                <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-black/25">
                  {item.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Climate Highlights */}
        <div className="mt-3 grid gap-3 lg:grid-cols-2">

          {/* Hottest */}
          <div className="rounded-[24px] border border-black/5 bg-white p-6">
            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef]">
                <Sun
                  size={20}
                  strokeWidth={1.6}
                />
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                  Warmest Forecast
                </p>

                <p className="mt-1 text-lg font-semibold text-[#171717]">
                  {hottestDay?.high != null
                    ? `${Math.round(
                        hottestDay.high
                      )}°`
                    : "--"}
                </p>
              </div>

            </div>

            <p className="mt-5 text-sm leading-6 text-black/45">
              The warmest expected temperature
              during the current 7-day forecast.
            </p>
          </div>

          {/* Wettest */}
          <div className="rounded-[24px] border border-black/5 bg-white p-6">
            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef]">
                <Cloud
                  size={20}
                  strokeWidth={1.6}
                />
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                  Wettest Forecast
                </p>

                <p className="mt-1 text-lg font-semibold text-[#171717]">
                  {wettestDay?.rain != null
                    ? `${wettestDay.rain.toFixed(
                        1
                      )} mm`
                    : "--"}
                </p>
              </div>

            </div>

            <p className="mt-5 text-sm leading-6 text-black/45">
              Highest expected daily
              precipitation during the forecast.
            </p>
          </div>

        </div>

        {/* Daily Climate Table */}
        <div className="mt-3 overflow-hidden rounded-[24px] border border-black/5 bg-white">

          <div className="flex items-center justify-between border-b border-black/5 px-5 py-5 sm:px-6">

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Forecast Climate
              </p>

              <h3 className="mt-1 text-base font-semibold text-[#171717]">
                Daily Climate Outlook
              </h3>
            </div>

            <CalendarDays
              size={19}
              strokeWidth={1.6}
              className="text-black/25"
            />

          </div>

          {/* Desktop */}
          <div className="hidden md:block">

            <div className="grid grid-cols-5 border-b border-black/5 px-6 py-3">
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                Day
              </p>

              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                High
              </p>

              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                Low
              </p>

              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                Rain
              </p>

              <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                UV
              </p>
            </div>

            {climateDays.map((day, index) => (
              <div
                key={day.date}
                className={`grid grid-cols-5 items-center px-6 py-4 ${
                  index !== climateDays.length - 1
                    ? "border-b border-black/5"
                    : ""
                }`}
              >

                <div>
                  <p className="text-xs font-medium text-[#171717]">
                    {index === 0
                      ? "Today"
                      : formatMonth(day.date)}
                  </p>
                </div>

                <p className="text-sm font-semibold">
                  {day.high != null
                    ? `${Math.round(day.high)}°`
                    : "--"}
                </p>

                <p className="text-sm text-black/40">
                  {day.low != null
                    ? `${Math.round(day.low)}°`
                    : "--"}
                </p>

                <p className="text-sm text-black/55">
                  {day.rain != null
                    ? `${day.rain.toFixed(1)} mm`
                    : "--"}
                </p>

                <p className="text-sm text-black/55">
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
                className="rounded-2xl bg-[#f7f7f3] p-4"
              >

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs font-semibold text-[#171717]">
                      {index === 0
                        ? "Today"
                        : formatMonth(day.date)}
                    </p>

                    <p className="mt-1 text-[10px] text-black/30">
                      Climate outlook
                    </p>
                  </div>

                  <p className="text-lg font-semibold">
                    {day.high != null
                      ? `${Math.round(day.high)}°`
                      : "--"}
                  </p>

                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-black/5 pt-3">

                  <div>
                    <p className="font-mono text-[8px] uppercase text-black/25">
                      Low
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.low != null
                        ? `${Math.round(day.low)}°`
                        : "--"}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[8px] uppercase text-black/25">
                      Rain
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.rain != null
                        ? `${day.rain.toFixed(
                            1
                          )} mm`
                        : "--"}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[8px] uppercase text-black/25">
                      UV
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.uv != null
                        ? day.uv.toFixed(1)
                        : "--"}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Total Rain */}
        <div className="mt-3 flex items-center justify-between rounded-[22px] border border-black/5 bg-[#171717] p-5 text-white">

          <div className="flex items-center gap-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <Droplets
                size={18}
                strokeWidth={1.6}
              />
            </div>

            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/35">
                Total Forecast Rain
              </p>

              <p className="mt-1 text-lg font-semibold">
                {totalRain.toFixed(1)} mm
              </p>
            </div>

          </div>

          <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">
            7 days
          </p>

        </div>

      </div>
    </section>
  );
}

export default ClimateInformation;