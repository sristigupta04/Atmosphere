import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  ChevronRight,
  Droplets,
  Wind,
} from "lucide-react";

const dailyData =[
    {
        day:"Today",
        date:"12/12/2023",
        icon:<Sun size={24} />,
        condition:"Sunny",
        high:"25°C",
        low:"15°C",
        rain:"0%",
        wind:"10 km/h",
    },
    {
    day: "Saturday",
    date: "Sep 12",
    icon: CloudRain,
    condition: "Light Rain",
    high: "29°",
    low: "23°",
    rain: "55%",
    wind: "14 km/h",
  },
  {
    day: "Sunday",
    date: "Sep 13",
    icon: Cloud,
    condition: "Cloudy",
    high: "30°",
    low: "24°",
    rain: "35%",
    wind: "11 km/h",
  },
  {
    day: "Monday",
    date: "Sep 14",
    icon: Sun,
    condition: "Mostly Sunny",
    high: "32°",
    low: "25°",
    rain: "18%",
    wind: "10 km/h",
  },
   {
    day: "Tuesday",
    date: "Sep 15",
    icon: CloudSun,
    condition: "Partly Cloudy",
    high: "33°",
    low: "25°",
    rain: "22%",
    wind: "13 km/h",
  },
  {
    day: "Wednesday",
    date: "Sep 16",
    icon: CloudLightning,
    condition: "Thunderstorms",
    high: "30°",
    low: "24°",
    rain: "68%",
    wind: "17 km/h",
  },
  {
    day: "Thursday",
    date: "Sep 17",
    icon: CloudRain,
    condition: "Rain",
    high: "28°",
    low: "23°",
    rain: "72%",
    wind: "15 km/h",
  },
]

function DailyForecast() {
    return(
        <section className="w-full bg-[#f7f7f3] py-10">
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                {/* jeader */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#6b7280]">
                            Extended Forecast
                        </p>
                        <h2 className="text-2xl font-semibold tracking-tight">
                            Daily Forecast
                        </h2>
                        </div>
                        <p className="mt-1 text-2xl font-semibold tracking-tight text-[#6b7280]">
                            7-Day Weather Forecast
                        </p>

                    </div>

            <div className="overflow-hidden rounded-[26px] border border-black/10 bg-white">
            {dailyData.map((weather,index)=>{
                const icon = weather.icon;
                const isToday = index === 0;
                return(
                    <div  key={weather.day}
                    className={`group grid grid-cols-[1.2fr_0.7fr_1fr_0.7fr] items-center gap-3 border-b
                        border-black/5 px-4 py-5 last:border-b-0 sm:grid-cols-[1.3fr_0.7fr_1fr_0.7fr]${
                            isToday ? "bg-[#f1f1ed]/70" : ""
                        }`} >
    <div className="min-w-0">

                  <div className="flex items-center gap-2">

                    <p className="truncate text-sm font-semibold">
                      {weather.day}
                    </p>

                    {isToday && (
                      <span className="rounded-full bg-[#171717] px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-white">
                        Now
                      </span>
                    )}

                  </div>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                    {weather.date}
                  </p>

                </div>


<div className="hidden min-w-0 sm:block">
    <p className="truncate text-sm text-black/65">{weather.condition}</p>
    </div>
    <div className="flex items-center gap-2">
        <span className="text-lg font-medium text-black/80">{weather.high}</span>
        <span className="text-sm text-black/50">{weather.low}</span>
    </div>
    <div className="hidden items-center gap-4 sm:flex">
        <div className="flex items-center gap-1">
            <Droplets size={14} strokeWidth={1.5} className="text-black/50" />
            <span className="font-mono text-[10px] text-black/50">{weather.rain}</span>
            </div>
</div>

<div className="flex justify-end">
    <button  type="button" aria-label="View Details" className="rounded-full p-2 text-black/50 transition-colors hover:bg-black/5 hover:text-black/80 flex h-9 w-9 items-center justify-center">
     <ChevronRight
                      size={16}
                      strokeWidth={1.8}
                    />
                  </button>

                </div>

              </div>
            );
          })}

        </div>

 <div className="mt-4 flex items-center justify-between px-1">

          <p className="text-[11px] text-black/35">
            High / Low temperature shown in °C
          </p>

          <p className="hidden font-mono text-[9px] uppercase tracking-wider text-black/25 sm:block">
            Updated just now
          </p>

        </div>

      </div>
    </section>
  );
}

export default DailyForecast;

            