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
  if (!weather?.daily) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-black/5" />

          <div className="mt-6 overflow-hidden rounded-[24px] border border-black/5 bg-white">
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
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/35">
              Extended Forecast
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              7-Day Forecast
            </h2>
          </div>

          <span className="hidden rounded-full border border-black/10 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-black/40 sm:block">
            {forecast.length} Days
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-[24px] border border-black/5 bg-white md:block">

          {/* Header */}
          <div className="grid grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_1fr] border-b border-black/5 px-6 py-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Day
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Condition
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Temperature
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Rain
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Wind
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              UV
            </p>
          </div>

          {/* Rows */}
          {forecast.map((day, index) => {
            const { label, Icon } = getWeatherInfo(
              day.weatherCode
            );

            return (
              <div
                key={day.date}
                className={`grid grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_1fr] items-center px-6 py-5 ${
                  index !== forecast.length - 1
                    ? "border-b border-black/5"
                    : ""
                } ${
                  index === 0
                    ? "bg-[#fafaf7]"
                    : ""
                }`}
              >

                {/* Day */}
                <div>
                  <p className="text-sm font-semibold text-[#171717]">
                    {formatDay(day.date, index)}
                  </p>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                    {formatDate(day.date)}
                  </p>
                </div>

                {/* Condition */}
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3ef]">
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
                  <span className="text-lg font-semibold text-[#171717]">
                    {day.maxTemperature != null
                      ? Math.round(day.maxTemperature)
                      : "--"}
                    °
                  </span>

                  <span className="ml-2 text-sm text-black/30">
                    {day.minTemperature != null
                      ? `${Math.round(
                          day.minTemperature
                        )}°`
                      : "--"}
                  </span>
                </div>

                {/* Rain */}
                <div>
                  <p className="text-sm font-medium text-[#171717]">
                    {day.precipitationProbability !=
                    null
                      ? `${Math.round(
                          day.precipitationProbability
                        )}%`
                      : "--"}
                  </p>

                  <p className="mt-1 text-[10px] text-black/30">
                    {day.precipitation != null
                      ? `${day.precipitation.toFixed(
                          1
                        )} mm`
                      : "--"}
                  </p>
                </div>

                {/* Wind */}
                <div>
                  <p className="text-sm font-medium text-[#171717]">
                    {day.wind != null
                      ? `${Math.round(day.wind)} km/h`
                      : "--"}
                  </p>

                  <p className="mt-1 text-[10px] text-black/30">
                    Max wind
                  </p>
                </div>

                {/* UV */}
                <div>
                  <p className="text-sm font-medium text-[#171717]">
                    {day.uv != null
                      ? day.uv.toFixed(1)
                      : "--"}
                  </p>

                  <p className="mt-1 text-[10px] text-black/30">
                    UV index
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {forecast.map((day, index) => {
            const { label, Icon } = getWeatherInfo(
              day.weatherCode
            );

            return (
              <div
                key={day.date}
                className={`rounded-[22px] border border-black/5 bg-white p-5 ${
                  index === 0
                    ? "ring-1 ring-black/10"
                    : ""
                }`}
              >

                {/* Top */}
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-semibold text-[#171717]">
                      {formatDay(day.date, index)}
                    </p>

                    <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                      {formatDate(day.date)}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3ef]">
                    <Icon
                      size={20}
                      strokeWidth={1.7}
                    />
                  </div>
                </div>

                {/* Temperature */}
                <div className="mt-6 flex items-end gap-2">

                  <span className="text-3xl font-semibold tracking-tight text-[#171717]">
                    {day.maxTemperature != null
                      ? Math.round(day.maxTemperature)
                      : "--"}
                    °
                  </span>

                  <span className="pb-1 text-lg text-black/30">
                    {day.minTemperature != null
                      ? `${Math.round(
                          day.minTemperature
                        )}°`
                      : "--"}
                  </span>

                  <span className="ml-auto pb-1 text-xs text-black/45">
                    {label}
                  </span>
                </div>

                {/* Stats */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/5 pt-4">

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
                        ? day.uv.toFixed(1)
                        : "--"}
                    </p>
                  </div>

                </div>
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