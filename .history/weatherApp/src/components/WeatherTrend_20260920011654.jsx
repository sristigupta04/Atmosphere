import {
  TrendingUp,
  Droplets,
  Wind,
  CloudRain,
} from "lucide-react";

function getStartIndex(hourly, currentTime) {
  const index = hourly.time.findIndex(
    (time) => time >= currentTime
  );

  return index >= 0 ? index : 0;
}

function getBarHeight(value, maxValue) {
  if (value == null || !maxValue || maxValue <= 0) {
    return 6;
  }

  return Math.max(
    6,
    Math.min(100, (value / maxValue) * 100)
  );
}

function formatHour(time) {
  if (!time) return "--";

  const hour = Number(
    time.split("T")[1]?.split(":")[0]
  );

  if (Number.isNaN(hour)) return "--";

  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour} ${suffix}`;
}

function WeatherTrends({ weather, unit }) {
  if (!weather?.hourly || !weather?.current) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-3 w-24 animate-pulse rounded-full bg-black/5" />

          <div className="mt-2 h-8 w-52 animate-pulse rounded-lg bg-black/5" />

          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            <div className="h-72 animate-pulse rounded-[24px] bg-white" />
            <div className="h-72 animate-pulse rounded-[24px] bg-white" />
          </div>
        </div>
      </section>
    );
  }

  const { hourly, current } = weather;

  const startIndex = getStartIndex(
    hourly,
    current.time
  );

  const times = hourly.time.slice(
    startIndex,
    startIndex + 24
  );

  const temperatures =
    hourly.temperature_2m?.slice(
      startIndex,
      startIndex + 24
    ) || [];

  const precipitation =
    hourly.precipitation?.slice(
      startIndex,
      startIndex + 24
    ) || [];

  const precipitationProbability =
    hourly.precipitation_probability?.slice(
      startIndex,
      startIndex + 24
    ) || [];

  const wind =
    hourly.wind_speed_10m?.slice(
      startIndex,
      startIndex + 24
    ) || [];

  const humidity =
    hourly.relative_humidity_2m?.slice(
      startIndex,
      startIndex + 24
    ) || [];

  const validTemps = temperatures.filter(
    (value) => value != null
  );

  const validWind = wind.filter(
    (value) => value != null
  );

  const validHumidity = humidity.filter(
    (value) => value != null
  );

  const validRain = precipitation.filter(
    (value) => value != null
  );

  const maxTemperature = validTemps.length
    ? Math.max(...validTemps)
    : 0;

  const minTemperature = validTemps.length
    ? Math.min(...validTemps)
    : 0;

  const maxWind = validWind.length
    ? Math.max(...validWind)
    : 1;

  const maxHumidity = validHumidity.length
    ? Math.max(...validHumidity)
    : 1;

  const maxRain = Math.max(
    ...(validRain.length ? validRain : [0]),
    1
  );

  const chartPoints = times
    .map((time, index) => ({
      time,
      temperature: temperatures[index],
      precipitation: precipitation[index],
      precipitationProbability:
        precipitationProbability[index],
      wind: wind[index],
      humidity: humidity[index],
    }))
    .filter((_, index) => index % 3 === 0);

  /* Temperature graph */

  const graphWidth = 800;
  const graphHeight = 220;

  const temperatureRange =
    maxTemperature - minTemperature || 1;

  const temperaturePoints = temperatures
    .map((temperature, index) => {
      if (temperature == null) return null;

      const x =
        (index /
          Math.max(temperatures.length - 1, 1)) *
        graphWidth;

      const y =
        graphHeight -
        ((temperature - minTemperature) /
          temperatureRange) *
          160 -
        25;

      return `${x},${y}`;
    })
    .filter(Boolean)
    .join(" ");

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/30">
            Next 24 Hours
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Weather Trends
          </h2>
        </div>

        {/* Temperature */}
        <div className="overflow-hidden rounded-[26px] border border-black/[0.06] bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.035)] sm:p-6">

          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Temperature Trend
              </p>

              <div className="mt-2 flex items-end gap-2">
                <p className="text-3xl font-semibold tracking-tight">
                  {current.temperature_2m != null
                    ? Math.round(
                        current.temperature_2m
                      )
                    : "--"}
                  °
                </p>

                <p className="pb-1 font-mono text-[9px] uppercase text-black/30">
                  °{unit}
                </p>
              </div>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef]">
              <TrendingUp
                size={19}
                strokeWidth={1.7}
              />
            </div>
          </div>

          {/* Chart */}
          <div className="relative mt-7 h-[220px] overflow-hidden rounded-2xl bg-[#fafaf8]">

            <div className="pointer-events-none absolute inset-x-0 top-[25px] border-t border-black/[0.05]" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-black/[0.05]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-[25px] border-t border-black/[0.05]" />

            <svg
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              className="relative h-full w-full"
              preserveAspectRatio="none"
            >
              {temperaturePoints && (
                <>
                  <polyline
                    points={temperaturePoints}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {temperatures.map(
                    (temperature, index) => {
                      if (temperature == null) {
                        return null;
                      }

                      const x =
                        (index /
                          Math.max(
                            temperatures.length - 1,
                            1
                          )) *
                        graphWidth;

                      const y =
                        graphHeight -
                        ((temperature -
                          minTemperature) /
                          temperatureRange) *
                          160 -
                        25;

                      return (
                        <circle
                          key={`${times[index]}-${index}`}
                          cx={x}
                          cy={y}
                          r="3.5"
                          fill="currentColor"
                        />
                      );
                    }
                  )}
                </>
              )}
            </svg>
          </div>

          {/* Time Labels */}
          <div className="mt-3 grid grid-cols-8 gap-2">
            {chartPoints.slice(0, 8).map((item) => (
              <p
                key={item.time}
                className="text-center font-mono text-[8px] uppercase tracking-wider text-black/25"
              >
                {formatHour(item.time)}
              </p>
            ))}
          </div>

          {/* Range */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-black/[0.05] pt-4">

            <TrendValue
              label="24h Low"
              value={
                validTemps.length
                  ? `${Math.round(
                      minTemperature
                    )}°`
                  : "--"
              }
            />

            <TrendValue
              label="24h High"
              value={
                validTemps.length
                  ? `${Math.round(
                      maxTemperature
                    )}°`
                  : "--"
              }
            />

          </div>
        </div>

        {/* Secondary Trends */}
        <div className="mt-3 grid gap-3 lg:grid-cols-3">

          <TrendCard
            title="Rain Trend"
            eyebrow="Precipitation"
            Icon={CloudRain}
            points={chartPoints}
            valueKey="precipitation"
            maxValue={maxRain}
            currentValue={
              precipitationProbability[0]
            }
            footerLabel="Probability"
            footerValue={
              precipitationProbability[0] != null
                ? `${Math.round(
                    precipitationProbability[0]
                  )}%`
                : "--"
            }
            secondaryValue={
              precipitation[0] != null
                ? `${Number(
                    precipitation[0]
                  ).toFixed(1)} mm`
                : "--"
            }
            secondaryLabel="Expected"
          />

          <TrendCard
            title="Wind Trend"
            eyebrow="Wind"
            Icon={Wind}
            points={chartPoints}
            valueKey="wind"
            maxValue={maxWind}
            footerLabel="Current Wind"
            footerValue={
              current.wind_speed_10m != null
                ? `${Math.round(
                    current.wind_speed_10m
                  )} km/h`
                : "--"
            }
          />

          <TrendCard
            title="Humidity Trend"
            eyebrow="Moisture"
            Icon={Droplets}
            points={chartPoints}
            valueKey="humidity"
            maxValue={maxHumidity}
            footerLabel="Current Humidity"
            footerValue={
              current.relative_humidity_2m != null
                ? `${Math.round(
                    current.relative_humidity_2m
                  )}%`
                : "--"
            }
          />

        </div>

      </div>
    </section>
  );
}

function TrendCard({
  title,
  eyebrow,
  Icon,
  points,
  valueKey,
  maxValue,
  footerLabel,
  footerValue,
  secondaryLabel,
  secondaryValue,
}) {
  return (
    <div className="group rounded-[24px] border border-black/[0.06] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]">

      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-black/30">
            {eyebrow}
          </p>

          <h3 className="mt-1 text-base font-semibold">
            {title}
          </h3>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3ef] transition group-hover:bg-[#171717] group-hover:text-white">
          <Icon
            size={17}
            strokeWidth={1.6}
          />
        </div>
      </div>

      {/* Bars */}
      <div className="mt-7 flex h-28 items-end gap-1.5 rounded-xl bg-[#fafaf8] px-2 py-2">
        {points.map((item) => {
          const value = item[valueKey];

          return (
            <div
              key={item.time}
              className="flex h-full flex-1 items-end"
              title={`${formatHour(item.time)} · ${
                value ?? "--"
              }`}
            >
              <div
                className="w-full rounded-t-md bg-black/15 transition-all duration-300 group-hover:bg-black/25"
                style={{
                  height: `${getBarHeight(
                    value,
                    maxValue
                  )}%`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-5 border-t border-black/[0.05] pt-4">
        <div className="flex items-end justify-between">

          <div>
            <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
              {footerLabel}
            </p>

            <p className="mt-1 text-sm font-semibold">
              {footerValue}
            </p>
          </div>

          {secondaryValue && (
            <div className="text-right">
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                {secondaryLabel}
              </p>

              <p className="mt-1 text-sm font-semibold">
                {secondaryValue}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function TrendValue({ label, value }) {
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

export default WeatherTrends;