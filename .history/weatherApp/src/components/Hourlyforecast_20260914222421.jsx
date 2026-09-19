import {
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
} from "lucide-react";

function getWeatherInfo(code) {
  if (code === 0) {
    return { label: "Clear", Icon: Sun };
  }

  if (code === 1 || code === 2) {
    return { label: "Partly Cloudy", Icon: CloudSun };
  }

  if (code === 3) {
    return { label: "Cloudy", Icon: Cloud };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { label: "Drizzle", Icon: CloudRain };
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return { label: "Rain", Icon: CloudRain };
  }

  if ([80, 81, 82].includes(code)) {
    return { label: "Showers", Icon: CloudRain };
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
  if (!weather?.hourly) {
    return (
      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-black/5 bg-white p-6">
          <div className="h-6 w-40 animate-pulse rounded bg-black/5" />

          <div className="mt-6 flex gap-3 overflow-hidden">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="min-w-[130px] rounded-2xl border border-black/5 p-4"
              >
                <div className="h-4 w-12 animate-pulse rounded bg-black/5" />
                <div className="mx-auto mt-6 h-10 w-10 animate-pulse rounded-full bg-black/5" />
                <div className="mx-auto mt-5 h-7 w-12 animate-pulse rounded bg-black/5" />
              </div>
            ))}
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

  if (startIndex === -1) {
    startIndex = 0;
  }

  const hourlyData = hourly.time
    .slice(startIndex, startIndex + 8)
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
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
              Forecast
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              Hourly Forecast
            </h2>
          </div>

          <span className="rounded-full border border-black/10 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-black/45">
            Next 8 Hours
          </span>
        </div>

        {/* Forecast Cards */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {hourlyData.map((item, index) => {
            const { label, Icon } = getWeatherInfo(item.weatherCode);

            const isCurrent = index === 0;

            return (
              <div
                key={`${item.time}-${index}`}
                className={`min-w-[145px] flex-1 rounded-[22px] border p-5 transition ${
                  isCurrent
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-black/5 bg-white text-[#171717]"
                }`}
              >
                {/* Time */}
                <div className="flex items-center justify-between">
                  <p
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isCurrent ? "text-white/55" : "text-black/40"
                    }`}
                  >
                    {isCurrent ? "Now" : formatHour(item.time)}
                  </p>

                  {isCurrent && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </div>

                {/* Weather Icon */}
                <div className="mt-7 flex justify-center">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      isCurrent ? "bg-white/10" : "bg-[#f3f3ef]"
                    }`}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                      className={
                        isCurrent ? "text-white" : "text-[#171717]"
                      }
                    />
                  </div>
                </div>

                {/* Temperature */}
                <div className="mt-5 text-center">
                  <p className="text-3xl font-semibold tracking-tight">
                    {item.temperature != null
                      ? Math.round(item.temperature)
                      : "--"}
                    °
                  </p>

                  <p
                    className={`mt-1 text-[11px] ${
                      isCurrent ? "text-white/50" : "text-black/40"
                    }`}
                  >
                    {label}
                  </p>
                </div>

                {/* Details */}
                <div
                  className={`mt-5 border-t pt-4 ${
                    isCurrent
                      ? "border-white/10"
                      : "border-black/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] ${
                        isCurrent
                          ? "text-white/45"
                          : "text-black/40"
                      }`}
                    >
                      Rain
                    </span>

                    <span className="text-[11px] font-medium">
                      {item.precipitationProbability != null
                        ? `${Math.round(
                            item.precipitationProbability
                          )}%`
                        : "--"}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span
                      className={`text-[10px] ${
                        isCurrent
                          ? "text-white/45"
                          : "text-black/40"
                      }`}
                    >
                      Wind
                    </span>

                    <span className="text-[11px] font-medium">
                      {item.wind != null
                        ? `${Math.round(item.wind)} km/h`
                        : "--"}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span
                      className={`text-[10px] ${
                        isCurrent
                          ? "text-white/45"
                          : "text-black/40"
                      }`}
                    >
                      Precip.
                    </span>

                    <span className="text-[11px] font-medium">
                      {item.precipitation != null
                        ? `${item.precipitation.toFixed(1)} mm`
                        : "--"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Unit info */}
        <p className="mt-4 text-right font-mono text-[9px] uppercase tracking-[0.16em] text-black/25">
          Temperature °{unit}
        </p>
      </div>
    </section>
  );
}

export default HourlyForecast;