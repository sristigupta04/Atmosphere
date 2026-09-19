import {
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Umbrella,
  CheckCircle2,
  AlertTriangle,
  Thermometer,
} from "lucide-react";

function getWeatherLabel(code) {
  if (code === 0) return "clear skies";
  if ([1, 2].includes(code)) return "partly cloudy skies";
  if (code === 3) return "cloudy skies";

  if ([45, 48].includes(code)) return "foggy conditions";

  if ([51, 53, 55, 56, 57].includes(code)) {
    return "drizzly conditions";
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return "rainy conditions";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "snowy conditions";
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
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-3 w-24 animate-pulse rounded-full bg-black/5" />
          <div className="mt-2 h-8 w-52 animate-pulse rounded-lg bg-black/5" />

          <div className="mt-6 h-64 animate-pulse rounded-[26px] bg-white" />
        </div>
      </section>
    );
  }

  const { current, daily } = weather;

  const todayCode = daily.weather_code?.[0];

  const todayHigh = daily.temperature_2m_max?.[0];
  const todayLow = daily.temperature_2m_min?.[0];

  const feelsHigh = daily.apparent_temperature_max?.[0];
  const feelsLow = daily.apparent_temperature_min?.[0];

  const rainProbability =
    daily.precipitation_probability_max?.[0];

  const rainAmount =
    daily.precipitation_sum?.[0];

  const maxWind =
    daily.wind_speed_10m_max?.[0];

  const uv =
    daily.uv_index_max?.[0];

  const temperature =
    current.temperature_2m;

  const feelsLike =
    current.apparent_temperature;

  const humidity =
    current.relative_humidity_2m;

  const currentWind =
    current.wind_speed_10m;

  const condition =
    getWeatherLabel(todayCode);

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
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/30">
            Your Day
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Daily Summary
          </h2>
        </div>

        {/* Main Summary */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#171717] p-6 text-white shadow-[0_15px_45px_rgba(0,0,0,0.10)] sm:p-8">
          
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/[0.05] blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Message */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Sun size={19} strokeWidth={1.6} />
                </div>

                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                  Today's Outlook
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {overallMessage}
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-6 text-white/45">
                Currently{" "}
                <span className="text-white/75">
                  {temperature != null
                    ? `${Math.round(temperature)}°${unit}`
                    : "--"}
                </span>{" "}
                and feels like{" "}
                <span className="text-white/75">
                  {feelsLike != null
                    ? `${Math.round(feelsLike)}°${unit}`
                    : "--"}
                </span>
                .
              </p>
            </div>

            {/* Range */}
            <div className="shrink-0 lg:text-right">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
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

          <SummaryStat
            label="Humidity"
            value={
              humidity != null
                ? `${Math.round(humidity)}%`
                : "--"
            }
            caption="Current"
            icon={Droplets}
          />

          <SummaryStat
            label="Wind"
            value={
              currentWind != null
                ? Math.round(currentWind)
                : "--"
            }
            suffix="km/h"
            caption="Current"
            icon={Wind}
          />

          <SummaryStat
            label="Rain Chance"
            value={
              rainProbability != null
                ? `${Math.round(rainProbability)}%`
                : "--"
            }
            caption="Today"
            icon={CloudRain}
          />

          <SummaryStat
            label="UV Index"
            value={
              uv != null
                ? Number(uv).toFixed(1)
                : "--"
            }
            caption="Max today"
            icon={Sun}
          />

        </div>

        {/* Recommendations */}
        <div className="mt-7">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
            Recommendations
          </p>

          <h3 className="mt-1 text-base font-semibold text-[#171717]">
            Plan Your Day
          </h3>

          <div className="mt-4 grid gap-3 md:grid-cols-3">

            <Recommendation
              icon={Umbrella}
              title="Rain"
              message={getRainAdvice(rainProbability)}
              warning={hasHighRain}
            />

            <Recommendation
              icon={Wind}
              title="Wind"
              message={getWindAdvice(maxWind)}
              warning={hasHighWind}
            />

            <Recommendation
              icon={Droplets}
              title="Comfort"
              message={
                hasHighHumidity
                  ? "Humidity is high, so it may feel warmer than the actual temperature."
                  : "Humidity levels look relatively comfortable for outdoor activity."
              }
              warning={hasHighHumidity}
            />

          </div>
        </div>

        {/* Snapshot */}
        <div className="mt-3 rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-6">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Expected Conditions
              </p>

              <h3 className="mt-1 text-base font-semibold">
                Today's Snapshot
              </h3>
            </div>

            <div className="rounded-full bg-[#f5f5f1] px-3 py-1.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-black/40">
                {rainAmount != null
                  ? `${Number(rainAmount).toFixed(1)} mm rain`
                  : "Rain data unavailable"}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">

            <SnapshotItem
              icon={Thermometer}
              label="Feels Like Range"
              value={
                feelsLow != null && feelsHigh != null
                  ? `${Math.round(feelsLow)}° — ${Math.round(feelsHigh)}°`
                  : "--"
              }
            />

            <SnapshotItem
              icon={Wind}
              label="Maximum Wind"
              value={
                maxWind != null
                  ? `${Math.round(maxWind)} km/h`
                  : "--"
              }
            />

            <SnapshotItem
              icon={CloudRain}
              label="Rain Total"
              value={
                rainAmount != null
                  ? `${Number(rainAmount).toFixed(1)} mm`
                  : "--"
              }
            />

          </div>
        </div>

      </div>
    </section>
  );
}

function SummaryStat({
  label,
  value,
  suffix,
  caption,
  icon: Icon,
}) {
  return (
    <div className="group rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between">
        <p className="text-xs text-black/40">
          {label}
        </p>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f3ef] transition group-hover:bg-[#171717] group-hover:text-white">
          <Icon size={16} strokeWidth={1.6} />
        </div>
      </div>

      <p className="mt-6 text-2xl font-semibold tracking-tight">
        {value}

        {suffix && (
          <span className="ml-1 text-xs font-normal text-black/30">
            {suffix}
          </span>
        )}
      </p>

      <p className="mt-1 text-[10px] text-black/30">
        {caption}
      </p>
    </div>
  );
}

function Recommendation({
  icon: Icon,
  title,
  message,
  warning,
}) {
  return (
    <div className="group rounded-[22px] border border-black/[0.06] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)]">

      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef] transition group-hover:bg-[#171717] group-hover:text-white">
          <Icon size={18} strokeWidth={1.6} />
        </div>

        {warning ? (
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
        {title}
      </h4>

      <p className="mt-2 text-xs leading-5 text-black/45">
        {message}
      </p>
    </div>
  );
}

function SnapshotItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f5f5f1]">
        <Icon
          size={16}
          strokeWidth={1.6}
          className="text-black/45"
        />
      </div>

      <div>
        <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold">
          {value}
        </p>
      </div>
    </div>
  );
}

export default DailySummary;