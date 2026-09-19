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
  if (!maxValue || maxValue === 0) return 5;

  return Math.max(
    8,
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
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-black/5" />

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

  /*
   * Next 24 hours
   */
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

  const maxTemperature = Math.max(
    ...temperatures.filter((value) => value != null)
  );

  const minTemperature = Math.min(
    ...temperatures.filter((value) => value != null)
  );

  const maxWind = Math.max(
    ...wind.filter((value) => value != null)
  );

  const maxHumidity = Math.max(
    ...humidity.filter((value) => value != null)
  );

  const maxRain = Math.max(
    ...precipitation.filter((value) => value != null),
    1
  );

  /*
   * Show every 3rd hour on charts
   * so the UI doesn't become overcrowded.
   */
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

  /*
   * Temperature SVG graph
   */
  const graphWidth = 800;
  const graphHeight = 220;

  const validTemps = temperatures.filter(
    (value) => value != null
  );

  const tempRange =
    maxTemperature - minTemperature || 1;

  const temperaturePoints = temperatures
    .map((temperature, index) => {
      if (temperature == null) return null;

      const x =
        (index / Math.max(temperatures.length - 1, 1)) *
        graphWidth;

      const y =
        graphHeight -
        ((temperature - minTemperature) /
          tempRange) *
          170 -
        25;

      return `${x},${y}`;
    })
    .filter(Boolean)
    .join(" ");

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
            Next 24 Hours
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Weather Trends
          </h2>
        </div>

        {/* Temperature Trend */}
        <div className="rounded-[24px] border border-black/5 bg-white p-5 sm:p-6">

          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Temperature
              </p>

              <div className="mt-2 flex items-end gap-2">
                <p className="text-3xl font-semibold tracking-tight text-[#171717]">
                  {current.temperature_2m != null
                    ? Math.round(
                        current.temperature_2m
                      )
                    : "--"}
                  °
                </p>

                <p className="pb-1 text-xs text-black/35">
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

          {/* Graph */}
          <div className="mt-8 overflow-hidden">
            <svg
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              className="h-[220px] w-full"
              preserveAspectRatio="none"
            >
              {/* Horizontal guides */}
              <line
                x1="0"
                y1="25"
                x2={graphWidth}
                y2="25"
                stroke="currentColor"
                strokeOpacity="0.06"
              />

              <line
                x1="0"
                y1="110"
                x2={graphWidth}
                y2="110"
                stroke="currentColor"
                strokeOpacity="0.06"
              />

              <line
                x1="0"
                y1="195"
                x2={graphWidth}
                y2="195"
                stroke="currentColor"
                strokeOpacity="0.06"
              />

              {/* Temperature line */}
              {temperaturePoints && (
                <polyline
                  points={temperaturePoints}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </div>

          {/* Time labels */}
          <div className="grid grid-cols-8 gap-2">
            {chartPoints.slice(0, 8).map((item) => (
              <p
                key={item.time}
                className="text-center font-mono text-[8px] uppercase tracking-wider text-black/25"
              >
                {formatHour(item.time)}
              </p>
            ))}
          </div>

          {/* Min Max */}
          <div className="mt-5 flex items-center gap-6 border-t border-black/5 pt-4">

            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                24h Low
              </p>

              <p className="mt-1 text-sm font-semibold">
                {validTemps.length
                  ? `${Math.round(
                      minTemperature
                    )}°`
                  : "--"}
              </p>
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                24h High
              </p>

              <p className="mt-1 text-sm font-semibold">
                {validTemps.length
                  ? `${Math.round(
                      maxTemperature
                    )}°`
                  : "--"}
              </p>
            </div>

          </div>
        </div>

        {/* Other Trends */}
        <div className="mt-3 grid gap-3 lg:grid-cols-3">

          {/* Rain */}
          <div className="rounded-[24px] border border-black/5 bg-white p-5">

            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                  Precipitation
                </p>

                <h3 className="mt-1 text-base font-semibold">
                  Rain Trend
                </h3>
              </div>

              <CloudRain
                size={19}
                strokeWidth={1.6}
                className="text-black/30"
              />
            </div>

            <div className="mt-7 flex h-28 items-end gap-1.5">
              {chartPoints.map((item) => (
                <div
                  key={item.time}
                  className="flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-black/15"
                    style={{
                      height: `${getBarHeight(
                        item.precipitation || 0,
                        maxRain
                      )}%`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                  Probability
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {currentIndexValue(
                    precipitationProbability,
                    0
                  ) != null
                    ? `${Math.round(
                        currentIndexValue(
                          precipitationProbability,
                          0
                        )
                      )}%`
                    : "--"}
                </p>
              </div>

              <div className="text-right">
                <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                  Expected
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {precipitation[0] != null
                    ? `${precipitation[0].toFixed(
                        1
                      )} mm`
                    : "--"}
                </p>
              </div>
            </div>
          </div>

          {/* Wind */}
          <div className="rounded-[24px] border border-black/5 bg-white p-5">

            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                  Wind
                </p>

                <h3 className="mt-1 text-base font-semibold">
                  Wind Trend
                </h3>
              </div>

              <Wind
                size={19}
                strokeWidth={1.6}
                className="text-black/30"
              />
            </div>

            <div className="mt-7 flex h-28 items-end gap-1.5">
              {chartPoints.map((item) => (
                <div
                  key={item.time}
                  className="flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-black/15"
                    style={{
                      height: `${getBarHeight(
                        item.wind || 0,
                        maxWind
                      )}%`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-black/5 pt-4">
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                Current Wind
              </p>

              <p className="mt-1 text-sm font-semibold">
                {current.wind_speed_10m != null
                  ? `${Math.round(
                      current.wind_speed_10m
                    )} km/h`
                  : "--"}
              </p>
            </div>
          </div>

          {/* Humidity */}
          <div className="rounded-[24px] border border-black/5 bg-white p-5">

            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                  Moisture
                </p>

                <h3 className="mt-1 text-base font-semibold">
                  Humidity Trend
                </h3>
              </div>

              <Droplets
                size={19}
                strokeWidth={1.6}
                className="text-black/30"
              />
            </div>

            <div className="mt-7 flex h-28 items-end gap-1.5">
              {chartPoints.map((item) => (
                <div
                  key={item.time}
                  className="flex h-full flex-1 items-end"
                >
                  <div
                    className="w-full rounded-t-md bg-black/15"
                    style={{
                      height: `${getBarHeight(
                        item.humidity || 0,
                        maxHumidity
                      )}%`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-black/5 pt-4">
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                Current Humidity
              </p>

              <p className="mt-1 text-sm font-semibold">
                {current.relative_humidity_2m !=
                null
                  ? `${Math.round(
                      current.relative_humidity_2m
                    )}%`
                  : "--"}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/*
 * Small helper to safely read an array value.
 */
function currentIndexValue(array, index) {
  if (!array || array[index] == null) {
    return null;
  }

  return array[index];
}

export default WeatherTrends;