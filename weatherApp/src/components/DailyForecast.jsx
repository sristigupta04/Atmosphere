import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  Umbrella,
  Wind,
} from "lucide-react";

function getWeatherInfo(code) {
  if (code === 0) {
    return { label: "Clear", Icon: Sun };
  }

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

function formatDay(date, index) {
  if (index === 0) return "Today";

  if (!date) return "--";

  const day = new Date(`${date}T12:00:00`);

  return day.toLocaleDateString("en-US", {
    weekday: "short",
  });
}

function formatDate(date) {
  if (!date) return "--";

  const day = new Date(`${date}T12:00:00`);

  return day.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function DailyForecast({ weather, unit }) {
  if (!weather?.daily?.time?.length) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-3 w-28 animate-pulse rounded-full bg-black/5" />

          <div className="mt-2 h-8 w-52 animate-pulse rounded-lg bg-black/5" />

          <div className="mt-6 overflow-hidden rounded-[26px] border border-black/5 bg-white">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="h-20 animate-pulse border-b border-black/5"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const daily = weather.daily;

  const forecast = daily.time.map((date, index) => ({
    date,
    weatherCode: daily.weather_code?.[index],

    maxTemperature:
      daily.temperature_2m_max?.[index],

    minTemperature:
      daily.temperature_2m_min?.[index],

    apparentMax:
      daily.apparent_temperature_max?.[index],

    apparentMin:
      daily.apparent_temperature_min?.[index],

    precipitation:
      daily.precipitation_sum?.[index],

    precipitationProbability:
      daily.precipitation_probability_max?.[index],

    wind:
      daily.wind_speed_10m_max?.[index],

    uv:
      daily.uv_index_max?.[index],
  }));

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/30">
              Extended Forecast
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              7-Day Forecast
            </h2>
          </div>

          <div className="hidden rounded-full border border-black/[0.06] bg-white px-3 py-1.5 sm:block">
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/35">
              {forecast.length} Days
            </span>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden overflow-hidden rounded-[26px] border border-black/[0.06] bg-white shadow-[0_10px_35px_rgba(0,0,0,0.035)] md:block">

          {/* Table Header */}
          <div className="grid grid-cols-[1.2fr_1.1fr_1fr_1fr_1fr_0.7fr] border-b border-black/[0.06] bg-[#fafaf8] px-6 py-4">
            {[
              "Day",
              "Condition",
              "Temperature",
              "Rain",
              "Wind",
              "UV",
            ].map((item) => (
              <p
                key={item}
                className="font-mono text-[8px] uppercase tracking-[0.16em] text-black/30"
              >
                {item}
              </p>
            ))}
          </div>

          {/* Rows */}
          {forecast.map((day, index) => {
            const { label, Icon } = getWeatherInfo(
              day.weatherCode
            );

            return (
              <div
                key={day.date}
                className={`group grid grid-cols-[1.2fr_1.1fr_1fr_1fr_1fr_0.7fr] items-center px-6 py-5 transition-colors ${
                  index !== forecast.length - 1
                    ? "border-b border-black/[0.05]"
                    : ""
                } ${
                  index === 0
                    ? "bg-[#fafaf7]"
                    : "hover:bg-[#fafaf8]"
                }`}
              >
                {/* Day */}
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#171717]">
                      {formatDay(day.date, index)}
                    </p>

                    {index === 0 && (
                      <span className="rounded-full bg-[#171717] px-2 py-0.5 font-mono text-[7px] uppercase tracking-wider text-white">
                        Now
                      </span>
                    )}
                  </div>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                    {formatDate(day.date)}
                  </p>
                </div>

                {/* Condition */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3ef] transition group-hover:bg-white">
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                    />
                  </div>

                  <span className="text-xs text-black/55">
                    {label}
                  </span>
                </div>

                {/* Temperature */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold">
                      {day.maxTemperature != null
                        ? Math.round(day.maxTemperature)
                        : "--"}
                      °
                    </span>

                    <span className="text-sm text-black/30">
                      {day.minTemperature != null
                        ? `${Math.round(
                            day.minTemperature
                          )}°`
                        : "--"}
                    </span>
                  </div>

                  {day.apparentMax != null && (
                    <p className="mt-1 text-[9px] text-black/25">
                      Feels {Math.round(day.apparentMax)}°
                    </p>
                  )}
                </div>

                {/* Rain */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <Umbrella
                      size={13}
                      strokeWidth={1.6}
                      className="text-black/30"
                    />

                    <p className="text-sm font-medium">
                      {day.precipitationProbability !=
                      null
                        ? `${Math.round(
                            day.precipitationProbability
                          )}%`
                        : "--"}
                    </p>
                  </div>

                  <p className="mt-1 text-[9px] text-black/30">
                    {day.precipitation != null
                      ? `${Number(day.precipitation).toFixed(
                          1
                        )} mm`
                      : "--"}
                  </p>
                </div>

                {/* Wind */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <Wind
                      size={13}
                      strokeWidth={1.6}
                      className="text-black/30"
                    />

                    <p className="text-sm font-medium">
                      {day.wind != null
                        ? `${Math.round(day.wind)} km/h`
                        : "--"}
                    </p>
                  </div>

                  <p className="mt-1 text-[9px] text-black/30">
                    Maximum
                  </p>
                </div>

                {/* UV */}
                <div>
                  <p className="text-sm font-medium">
                    {day.uv != null
                      ? Number(day.uv).toFixed(1)
                      : "--"}
                  </p>

                  <p className="mt-1 text-[9px] text-black/30">
                    UV index
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile */}
        <div className="space-y-3 md:hidden">
          {forecast.map((day, index) => {
            const { label, Icon } = getWeatherInfo(
              day.weatherCode
            );

            return (
              <div
                key={day.date}
                className={`rounded-[23px] border border-black/[0.06] bg-white p-5 transition-all ${
                  index === 0
                    ? "shadow-[0_8px_25px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
                    : ""
                }`}
              >
                {/* Top */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold">
                        {formatDay(day.date, index)}
                      </p>

                      {index === 0 && (
                        <span className="rounded-full bg-[#171717] px-2 py-0.5 font-mono text-[7px] uppercase text-white">
                          Now
                        </span>
                      )}
                    </div>

                    <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                      {formatDate(day.date)}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3f3ef]">
                    <Icon
                      size={21}
                      strokeWidth={1.7}
                    />
                  </div>
                </div>

                {/* Main Weather */}
                <div className="mt-6 flex items-end">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-semibold tracking-tight">
                        {day.maxTemperature != null
                          ? Math.round(
                              day.maxTemperature
                            )
                          : "--"}
                        °
                      </span>

                      <span className="text-lg text-black/30">
                        {day.minTemperature != null
                          ? `${Math.round(
                              day.minTemperature
                            )}°`
                          : "--"}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-black/40">
                      {label}
                    </p>
                  </div>

                  {day.apparentMax != null && (
                    <div className="ml-auto text-right">
                      <p className="font-mono text-[8px] uppercase tracking-wider text-black/25">
                        Feels
                      </p>

                      <p className="mt-1 text-xs font-medium">
                        {Math.round(day.apparentMax)}°
                      </p>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/[0.06] pt-4">

                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                      Rain
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.precipitationProbability !=
                      null
                        ? `${Math.round(
                            day.precipitationProbability
                          )}%`
                        : "--"}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                      Wind
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.wind != null
                        ? `${Math.round(day.wind)} km/h`
                        : "--"}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                      UV
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {day.uv != null
                        ? Number(day.uv).toFixed(1)
                        : "--"}
                    </p>
                  </div>
                </div>

                {/* Rain amount */}
                {day.precipitation != null &&
                  day.precipitation > 0 && (
                    <div className="mt-3 rounded-xl bg-[#f7f7f3] px-3 py-2">
                      <p className="font-mono text-[8px] uppercase tracking-wider text-black/30">
                        Expected precipitation
                      </p>

                      <p className="mt-1 text-xs font-medium">
                        {Number(day.precipitation).toFixed(1)} mm
                      </p>
                    </div>
                  )}
              </div>
            );
          })}
        </div>

        {/* Unit */}
        <p className="mt-4 text-right font-mono text-[9px] uppercase tracking-[0.16em] text-black/25">
          Temperature °{unit}
        </p>
      </div>
    </section>
  );
}

export default DailyForecast;