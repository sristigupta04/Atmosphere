import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  Wind,
  Droplets,
} from "lucide-react";

const hourlyData = [
  {
    time: "12 PM",
    temperature: "28°",
    condition: "Partly cloudy",
    rain: "20%",
    wind: "11 km/h",
    icon: CloudSun,
  },
  {
    time: "1 PM",
    temperature: "29°",
    condition: "Partly cloudy",
    rain: "22%",
    wind: "12 km/h",
    icon: CloudSun,
  },
  {
    time: "2 PM",
    temperature: "30°",
    condition: "Mostly sunny",
    rain: "18%",
    wind: "13 km/h",
    icon: Sun,
  },
  {
    time: "3 PM",
    temperature: "30°",
    condition: "Cloudy",
    rain: "25%",
    wind: "14 km/h",
    icon: Cloud,
  },
  {
    time: "4 PM",
    temperature: "29°",
    condition: "Light rain",
    rain: "48%",
    wind: "15 km/h",
    icon: CloudRain,
  },
  {
    time: "5 PM",
    temperature: "28°",
    condition: "Light rain",
    rain: "55%",
    wind: "16 km/h",
    icon: CloudRain,
  },
  {
    time: "6 PM",
    temperature: "27°",
    condition: "Thunderstorms",
    rain: "68%",
    wind: "18 km/h",
    icon: CloudLightning,
  },
  {
    time: "7 PM",
    temperature: "26°",
    condition: "Cloudy",
    rain: "42%",
    wind: "16 km/h",
    icon: Cloud,
  },
];

function HourlyForecast() {
  return (
    <section className="w-full bg-[#f7f7f3] py-7">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-5 flex items-end justify-between">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
              Today
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Hourly Forecast
            </h2>
          </div>

          <p className="hidden text-sm text-black/40 sm:block">
            Next 8 hours
          </p>

        </div>

        {/* Forecast Cards */}
        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">

          {hourlyData.map((weather, index) => {
            const Icon = weather.icon;
            const isCurrent = index === 0;

            return (
              <div
                key={weather.time}
                className={`group min-w-[150px] shrink-0 rounded-[22px] border p-5 transition-all duration-200 ${
                  isCurrent
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-black/10 bg-white text-[#171717] hover:-translate-y-1 hover:border-black/20"
                }`}
              >

                {/* Time */}
                <div className="flex items-center justify-between">

                  <p
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isCurrent ? "text-white/50" : "text-black/35"
                    }`}
                  >
                    {isCurrent ? "Now" : weather.time}
                  </p>

                  {isCurrent && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}

                </div>

                {/* Weather Icon */}
                <div className="my-7 flex justify-center">
                  <Icon
                    size={42}
                    strokeWidth={1.3}
                    className={
                      isCurrent ? "text-white" : "text-black/65"
                    }
                  />
                </div>

                {/* Temperature */}
                <p className="text-center text-3xl font-light tracking-tight">
                  {weather.temperature}
                </p>

                {/* Condition */}
                <p
                  className={`mt-2 text-center text-[11px] ${
                    isCurrent ? "text-white/50" : "text-black/40"
                  }`}
                >
                  {weather.condition}
                </p>

                {/* Rain */}
                <div
                  className={`mt-5 flex items-center justify-between border-t pt-4 ${
                    isCurrent
                      ? "border-white/10"
                      : "border-black/5"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Droplets
                      size={13}
                      strokeWidth={1.8}
                      className={
                        isCurrent
                          ? "text-white/45"
                          : "text-black/35"
                      }
                    />

                    <span
                      className={`font-mono text-[10px] ${
                        isCurrent
                          ? "text-white/55"
                          : "text-black/45"
                      }`}
                    >
                      {weather.rain}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] ${
                      isCurrent
                        ? "text-white/35"
                        : "text-black/30"
                    }`}
                  >
                    rain
                  </span>
                </div>

                {/* Wind */}
                <div className="mt-3 flex items-center gap-1.5">

                  <Wind
                    size={13}
                    strokeWidth={1.8}
                    className={
                      isCurrent
                        ? "text-white/45"
                        : "text-black/35"
                    }
                  />

                  <span
                    className={`font-mono text-[10px] ${
                      isCurrent
                        ? "text-white/55"
                        : "text-black/45"
                    }`}
                  >
                    {weather.wind}
                  </span>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HourlyForecast;