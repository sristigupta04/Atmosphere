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
        
    )
    