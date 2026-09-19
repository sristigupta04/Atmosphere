import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from "lucide-react";

function getWeatherInfo(code) {
  if (code === 0) return { label: "Clear", Icon: Sun };

  if ([1, 2].includes(code)) {
    return { label: "Partly Cloudy", Icon: CloudSun };
  }

  if (code === 3) {
    return { label: "Cloudy", Icon: Cloud };
  }

  if ([45, 48].includes(code)) {
    return { label: "Foggy", Icon: CloudFog };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { label: "Drizzle", Icon: CloudDrizzle };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { label: "Rain", Icon: CloudRain };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: "Snow", Icon: CloudSnow };
  }

  if ([95, 96, 99].includes(code)) {
    return { label: "Thunderstorm", Icon: CloudLightning };
  }

  return { label: "Cloudy", Icon: Cloud };
}

function formatHour(time) {
  if (!time) return "--";

  const hour = Number(time.split("T")[1]?.split(":")[0]);

  if (Number.isNaN(hour)) return "--";

  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour} ${suffix}`;
}

function HourlyForecast({ weather, unit }) {
  if (!weather?.hourly?.time?.length) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-black/5 bg-white p-5 sm:p-6">
            <div className="h-3 w-24 animate-pulse rounded-full bg-black/5" />
            <div className="mt-2 h-7 w-48 animate-pulse rounded-lg bg-black/5" />

            <div className="mt-6 flex gap-3 overflow-hidden">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="min-w-[145px] rounded-[22px] border border-black/5 p-5"
                >
                  <div className="h-3 w-12 animate-pulse rounded bg-black/5" />
                  <div className="mx-auto mt-7 h-12 w-12 animate-pulse rounded-full bg-black/5" />
                  <div className="mx-auto mt-5 h-8 w-14 animate-pulse rounded bg-black/5" />
                  <div className="mt-6 h-16 animate-pulse rounded-xl bg-black/[0.03]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const hourly = weather.hourly;
  const currentTime = weather.current?.time;

  let startIndex = hourly.time.findIndex(
    (time) => time >= currentTime
  );

  if (startIndex === -1) startIndex = 0;

  const hourlyData = hourly.time
    .slice(startIndex, startIndex + 12)
    .map((time, index) => {
      const realIndex = startIndex + index;

      return {
        time,
        temperature: hourly.temperature_2m?.[realIndex],
        precipitationProbability:
          hourly.precipitation_probability?.[realIndex],
        precipitation: hourly.precipitation?.[realIndex],
        wind: hourly.wind_speed_10m?.[realIndex],
        weatherCode: hourly.weather_code?.[realIndex],
      };
    });

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-black/[0.06] bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:p-6">
          {/* Header */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
                Forecast Timeline
              </p>

              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
                Hourly Forecast
              </h2>
            </div>

            <div className="hidden rounded-full border border-black/5 bg-[#f7f7f3] px-3 py-1.5 sm:block">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/40">
                Next 12 Hours
              </span>
            </div>
          </div>

          {/* Cards */}
          <div className="mt-6 flex gap-3 overflow-x-auto pb-3 scrollbar-hide">
            {hourlyData.map((item, index) => {
              const { label, Icon } = getWeatherInfo(item.weatherCode);
              const isCurrent = index === 0;

              return (
                <div
                  key={`${item.time}-${index}`}
                  className={`group relative min-w-[148px] flex-1 overflow-hidden rounded-[23px] border p-4 transition-all duration-300 ${
                    isCurrent
                      ? "border-[#171717] bg-[#171717] text-white shadow-[0_10px_30px_rgba(0,0,0,0.14)]"
                      : "border-black/[0.06] bg-[#fafaf8] text-[#171717] hover:-translate-y-1 hover:border-black/10 hover:bg-white hover:shadow-[0_10px_25px_rgba(0,0,0,0.06)]"
                  }`}
                >
                  {isCurrent && (
                    <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-white/10 blur-2xl" />
                  )}

                  {/* Time */}
                  <div className="relative flex items-center justify-between">
                    <p
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isCurrent ? "text-white/55" : "text-black/40"
                      }`}
                    >
                      {isCurrent ? "Now" : formatHour(item.time)}
                    </p>

                    {isCurrent && (
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                      </span>
                    )}
                  </div>

                  {/* Icon */}
                  <div className="relative mt-6 flex justify-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                        isCurrent
                          ? "bg-white/10"
                          : "bg-white shadow-sm group-hover:scale-105"
                      }`}
                    >
                      <Icon
                        size={25}
                        strokeWidth={1.7}
                        className={
                          isCurrent ? "text-white" : "text-[#272727]"
                        }
                      />
                    </div>
                  </div>

                  {/* Temperature */}
                  <div className="relative mt-4 text-center">
                    <p className="text-[29px] font-semibold leading-none tracking-tight">
                      {item.temperature != null
                        ? Math.round(item.temperature)
                        : "--"}
                      °
                    </p>

                    <p
                      className={`mt-2 text-[10px] ${
                        isCurrent ? "text-white/50" : "text-black/40"
                      }`}
                    >
                      {label}
                    </p>
                  </div>

                  {/* Details */}
                  <div
                    className={`relative mt-5 space-y-2 border-t pt-3 ${
                      isCurrent
                        ? "border-white/10"
                        : "border-black/[0.06]"
                    }`}
                  >
                    <ForecastMetric
                      label="Rain"
                      value={
                        item.precipitationProbability != null
                          ? `${Math.round(
                              item.precipitationProbability
                            )}%`
                          : "--"
                      }
                      dark={isCurrent}
                    />

                    <ForecastMetric
                      label="Wind"
                      value={
                        item.wind != null
                          ? `${Math.round(item.wind)} km/h`
                          : "--"
                      }
                      dark={isCurrent}
                    />

                    <ForecastMetric
                      label="Precip."
                      value={
                        item.precipitation != null
                          ? `${Number(item.precipitation).toFixed(1)} mm`
                          : "--"
                      }
                      dark={isCurrent}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom info */}
          <div className="mt-2 flex items-center justify-between border-t border-black/[0.05] pt-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/25">
              Live hourly conditions
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
              °{unit}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ForecastMetric({ label, value, dark }) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`text-[10px] ${
          dark ? "text-white/40" : "text-black/35"
        }`}
      >
        {label}
      </span>

      <span className="text-[10px] font-medium">{value}</span>
    </div>
  );
}

export default HourlyForecast;