import {
  Map,
  Layers,
  Plus,
  Minus,
  LocateFixed,
  CloudRain,
  Wind,
  Thermometer,
  Droplets,
} from "lucide-react";


import { useState } from "react";

const mapLayer =[
    {
        id:"precipitation",
        label:"Precipitation",
        icon: CloudRain,

    },
    {
        id:"wind",
        label:"Wind",
        icon: Wind,
    },
    {
        id:"temperature",
        label:"Temperature",
        icon: Thermometer,
    },
    {
        id:"humidity",
        label:"Humidity",
        icon: Droplets,
    }
]

function WeatherMap() {
    const [activeLayer, setActiveLayer] = useState("precipitation");
    const [zoom , setzoom] = useState(5);
