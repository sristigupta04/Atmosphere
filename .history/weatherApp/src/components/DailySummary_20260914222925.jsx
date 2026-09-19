import {
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Umbrella,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

function getWeatherLabel(code) {
  if (code === 0) return "clear skies";
  if (code === 1 || code === 2) return "partly cloudy skies";
  if (code === 3) return "cloudy skies";

  if ([51, 53, 55, 56, 57].includes(code)) {
    return "drizzly conditions";
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return "rainy conditions";
  }

  if ([80, 81, 82].includes(code)) {
    return "rain showers";
  }

  if ([95, 96, 99].includes(code)) {
    return "thunderstorm conditions";
  }

  return "mixed conditions";
}

function getRainAdvice(probability) {
  if (probability == null) {
    return "Rain information is currently unavailable.";
  }

  if (probability >= 70) {
    return "Rain is quite likely. Carry an umbrella if you are heading outside.";
  }

  if (probability >= 40) {
    return "There is a moderate chance of rain. Keep an umbrella nearby.";
  }

  return "Rain chances are relatively low today.";
}

function getWindAdvice(wind) {
  if (wind == null) {
    return "Wind information is currently unavailable.";
  }

  if (wind >= 35) {
    return "Strong winds are expected. Take extra care outdoors.";
  }

  if (wind >= 20) {
    return "It may feel breezy outside.";
  }

  return "Winds should remain relatively calm.";
}

function DailySummary({ weather, unit }) {
  if (!weather?.current || !weather?.daily) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-black/5" />

          <div className="mt-6 h-64 animate-pulse rounded-[24px] bg-white" />
        </div>
      </section>
    );
  }

  const { current, daily, hourly } = weather;

  const currentIndex =
    hourly?.time?.findIndex(
      (time) => time >= current.time
    ) ?? 0;

  const hourlyIndex =
    currentIndex >= 0 ? currentIndex : 0;

  const todayCode = daily.weather_code?.[0];

  const todayHigh =
    daily.temperature_2m_max?.[0];

  const todayLow =
    daily.temperature_2m_min?.[0];

  const todayFeelsHigh =
    daily.apparent_temperature_max?.[0];

  const todayFeelsLow =
    daily.apparent_temperature_min?.[0];

  const rainProbability =
    daily.precipitation_probability_max?.[0];

  const rainAmount =
    daily.precipitation_sum?.[0];

  const maxWind =
    daily.wind_speed_10m_max?.[0];

  const uv =
    daily.uv_index_max?.[0];

  const currentTemperature =
    current.temperature_2m;

  const feelsLike =
    current.apparent_temperature;

  const humidity =
    current.relative_humidity_2m;

  const currentWind =
    current.wind_speed_10m;

  const condition =
    getWeatherLabel(todayCode);

  /*
   * Determine whether today looks comfortable,
   * rainy or windy.
   */
  const hasHighRain =
    rainProbability != null &&
    rainProbability >= 60;

  const hasHighWind =
    maxWind != null &&
    maxWind >= 35;

  const hasHighHumidity =
    humidity != null &&
    humidity >= 75;

  let overallMessage =
    `Today is expected to bring ${condition}`;

  if (todayHigh != null) {
    overallMessage += ` with temperatures reaching around ${Math.round(
      todayHigh
    )}°`;
  }

  if (todayLow != null) {
    overallMessage += ` and dropping to around ${Math.round(
      todayLow
    )}°`;
  }

  overallMessage += ".";

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
            Your Day
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Daily Summary
          </h2>
        </div>

        {/* Main Summary */}
        <div className="rounded-[26px] bg-[#171717] p-6 text-white sm:p-8">

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Main Message */}
            <div className="max-w-2xl">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Sun
                    size={19}
                    strokeWidth={1.6}
                  />
                </div>

                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                  Today's Outlook
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {overallMessage}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-6 text-white/45">
                Currently it is{" "}
                {currentTemperature != null
                  ? `${Math.round(
                      currentTemperature
                    )}°${unit}`
                  : "--"}{" "}
                and feels like{" "}
                {feelsLike != null
                  ? `${Math.round(
                      feelsLike
                    )}°${unit}`
                  : "--"}.
              </p>

            </div>

            {/* Temperature */}
            <div className="shrink-0 lg:text-right">

              <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                Today's Range
              </p>

              <p className="mt-2 text-4xl font-semibold tracking-tight">
                {todayHigh != null
                  ? `${Math.round(todayHigh)}°`
                  : "--"}
                <span className="mx-2 text-white/20">
                  /
                </span>
                {todayLow != null
                  ? `${Math.round(todayLow)}°`
                  : "--"}
              </p>

              <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-white/25">
                High / Low · °{unit}
              </p>

            </div>

          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">

          <div className="rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-black/40">
                Humidity
              </p>

              <Droplets
                size={18}
                strokeWidth={1.6}
                className="text-black/25"
              />
            </div>

            <p className="mt-6 text-2xl font-semibold">
              {humidity != null
                ? `${Math.round(humidity)}%`
                : "--"}
            </p>

            <p className="mt-1 text-[10px] text-black/30">
              Current
            </p>
          </div>

          <div className="rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-black/40">
                Wind
              </p>

              <Wind
                size={18}
                strokeWidth={1.6}
                className="text-black/25"
              />
            </div>

            <p className="mt-6 text-2xl font-semibold">
              {currentWind != null
                ? Math.round(currentWind)
                : "--"}
              <span className="ml-1 text-xs font-normal text-black/30">
                km/h
              </span>
            </p>

            <p className="mt-1 text-[10px] text-black/30">
              Current
            </p>
          </div>

          <div className="rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-black/40">
                Rain Chance
              </p>

              <CloudRain
                size={18}
                strokeWidth={1.6}
                className="text-black/25"
              />
            </div>

            <p className="mt-6 text-2xl font-semibold">
              {rainProbability != null
                ? `${Math.round(
                    rainProbability
                  )}%`
                : "--"}
            </p>

            <p className="mt-1 text-[10px] text-black/30">
              Today
            </p>
          </div>

          <div className="rounded-[22px] border border-black/5 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-black/40">
                UV Index
              </p>

              <Sun
                size={18}
                strokeWidth={1.6}
                className="text-black/25"
              />
            </div>

            <p className="mt-6 text-2xl font-semibold">
              {uv != null
                ? uv.toFixed(1)
                : "--"}
            </p>

            <p className="mt-1 text-[10px] text-black/30">
              Max today
            </p>
          </div>

        </div>

        {/* Recommendations */}
        <div className="mt-3">

          <div className="mb-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
              Recommendations
            </p>

            <h3 className="mt-1 text-base font-semibold text-[#171717]">
              Plan Your Day
            </h3>
          </div>

          <div className="grid gap-3 md:grid-cols-3">

            {/* Rain */}
            <div
              className={`rounded-[22px] border p-5 ${
                hasHighRain
                  ? "border-black/10 bg-white"
                  : "border-black/5 bg-white"
              }`}
            >
              <div className="flex items-start justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef]">
                  <Umbrella
                    size={18}
                    strokeWidth={1.6}
                  />
                </div>

                {hasHighRain ? (
                  <AlertTriangle
                    size={17}
                    strokeWidth={1.6}
                    className="text-black/35"
                  />
                ) : (
                  <CheckCircle2
                    size={17}
                    strokeWidth={1.6}
                    className="text-black/25"
                  />
                )}

              </div>

              <h4 className="mt-5 text-sm font-semibold">
                Rain
              </h4>

              <p className="mt-2 text-xs leading-5 text-black/45">
                {getRainAdvice(
                  rainProbability
                )}
              </p>
            </div>

            {/* Wind */}
            <div className="rounded-[22px] border border-black/5 bg-white p-5">

              <div className="flex items-start justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef]">
                  <Wind
                    size={18}
                    strokeWidth={1.6}
                  />
                </div>

                {hasHighWind ? (
                  <AlertTriangle
                    size={17}
                    strokeWidth={1.6}
                    className="text-black/35"
                  />
                ) : (
                  <CheckCircle2
                    size={17}
                    strokeWidth={1.6}
                    className="text-black/25"
                  />
                )}

              </div>

              <h4 className="mt-5 text-sm font-semibold">
                Wind
              </h4>

              <p className="mt-2 text-xs leading-5 text-black/45">
                {getWindAdvice(maxWind)}
              </p>
            </div>

            {/* Comfort */}
            <div className="rounded-[22px] border border-black/5 bg-white p-5">

              <div className="flex items-start justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef]">
                  <Droplets
                    size={18}
                    strokeWidth={1.6}
                  />
                </div>

                <CheckCircle2
                  size={17}
                  strokeWidth={1.6}
                  className="text-black/25"
                />

              </div>

              <h4 className="mt-5 text-sm font-semibold">
                Comfort
              </h4>

              <p className="mt-2 text-xs leading-5 text-black/45">
                {hasHighHumidity
                  ? "Humidity is high, so it may feel warmer than the actual temperature."
                  : "Humidity levels look relatively comfortable for outdoor activity."}
              </p>
            </div>

          </div>
        </div>

        {/* Forecast Summary */}
        <div className="mt-3 rounded-[22px] border border-black/5 bg-white p-5 sm:p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Expected Conditions
              </p>

              <h3 className="mt-1 text-base font-semibold">
                Today's Snapshot
              </h3>
            </div>

            <p className="font-mono text-[9px] uppercase tracking-wider text-black/25">
              {rainAmount != null
                ? `${rainAmount.toFixed(
                    1
                  )} mm rain`
                : "Rain data unavailable"}
            </p>

          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">

            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                Feels Like Range
              </p>

              <p className="mt-2 text-sm font-semibold">
                {todayFeelsLow != null
                  ? `${Math.round(
                      todayFeelsLow
                    )}°`
                  : "--"}

                <span className="mx-1 text-black/20">
                  —
                </span>

                {todayFeelsHigh != null
                  ? `${Math.round(
                      todayFeelsHigh
                    )}°`
                  : "--"}
              </p>
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                Maximum Wind
              </p>

              <p className="mt-2 text-sm font-semibold">
                {maxWind != null
                  ? `${Math.round(
                      maxWind
                    )} km/h`
                  : "--"}
              </p>
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                Rain Total
              </p>

              <p className="mt-2 text-sm font-semibold">
                {rainAmount != null
                  ? `${rainAmount.toFixed(
                      1
                    )} mm`
                  : "--"}
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default DailySummary;