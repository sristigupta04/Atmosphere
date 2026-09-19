import {
  Thermometer,
  ThermometerSun,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Sun,
  WindArrowDown,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Moon,
} from "lucide-react";




const weatherDetails = [
    {
        label: "Temperature",
        value: "28°",
        icon: ThermometerSun,
        description: "Feels like 31°",
    },
    {
        label:"feels like",
        value: "31°",
        icon: Thermometer,
        description: "Real feel temperature",
    },
    {
        label:"cloud cover",
        value: "20%",
        icon: Cloud,
        description: "Percentage of cloud cover",

    },
    {
        label:"precipitation",
        value: "20%",
        icon: CloudRain,
        description: "Chance of rain",
    },
    {
        label:"wind",
        value: "12 km/h",
        icon: Wind,
        description: "Wind speed",
    },
    {
        label:"humidity",
        value: "74%",
        icon: Droplets,
        description: "Percentage of humidity",
    },
    {
        label :"UV Index",
        value: "5",
        icon: Sun,
        description: "UV index level",
    },
    {
        label:"AQI",
        value: "50",
        icon: Gauge,
        description: "Air Quality Index",
    },
    {
        label:"Visibility", 
        value: "8 km",
        icon: Eye,
        description: "Distance at which objects can be seen",
    },
    {
        label:"pressure",
        value: "1015 hPa",
        icon: WindArrowDown,
        description: "Atmospheric pressure",
    },
    {
        label:"Moon",
        value: "Waxing Crescent",
        icon: Moon,
        description: "Current moon phase",
    },
    {label:"sun",
        value: "6:00 AM / 6:00 PM",
        icon: Sunrise,
        description: "Sunrise and sunset times",
    }
]


function WeatherDetail() {
    return(
<section  className ="w-full bg-[#f7f7f3] py-7">
    <div className="mx-auto w-full max-w-0[1440px] px-4 sm:px-6 lg:px-8">
        {/* section */}
        <div className="mb-6 flex items-end justify-between">
            <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">Condition</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">Weather Details</h2>
            </div>
            <p className="text-sm text-black/50 sm:block">current conditions</p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {weatherDetails.map((detail) => {
            const Icon = detail.icon;
            return(
                <div key={detail.label} className="group rounded-[22px] border border-black/10 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-black/20">
                    <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f7f3] p-2 text-[#171717]" />
                        <Icon size={18} strokeWidth={1.7} className="text-[#171717]/50" />
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-widest text-black/35">{detail.label}</span>
                    <p className="text-2xl font-medoum tracking-tight text-[#171717]sm:text-3xl">{detail.value}</p>
                      <p className="mt-2 text-[11px] leading-relaxed text-black/40">
                    {detail.description}
                  </p>

                </div>

              </div>
            );
        })};
        

                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-[22px] border border-black/10 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-black/20">
                    <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f7f3] p-2 text-[#171717]">
                            <Sunrise size={18} strokeWidth={1.7} className="text-[#171717]/50" />
                        </div>
                        <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-black/35">Sunrise</p>
                            <p className="text-2xl font-medium tracking-tight text-[#171717] sm:text-3xl">05:42 AM</p>
                        </div>
                        <sun size={18} strokeWidth={1.7} className="text-[#171717]/50" />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f7f3] p-2 text-[#171717]">
                            <Sunset size={18} strokeWidth={1.7} className="text-[#171717]/50" />
                        </div>
                        <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-black/35">Sunset</p>
                            <p className="text-2xl font-medium tracking-tight text-[#171717] sm:text-3xl">06:12 PM</p>
                        </div>
                    </div>
                    <Moon size={18} strokeWidth={1.7} className="text-[#171717]/50" />
                </div>
            </div>
    </div>
    </section>
    );
}
export default WeatherDetail;