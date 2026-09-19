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

    const active = mapLayer.find((layer) => layer.id === activeLayer);

    const Active = active ? active.icon : null;
    const increaseZoom = () => {
        setzoom((prevZoom) => Math.min(prevZoom + 1, 12));
    }
    const decreaseZoom = () => {
        setzoom((prevZoom) => Math.max(prevZoom - 1, 3));
    }
    return(
        <section className="w-full bg-[#f7f7f3] py-10">
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-end justify-between">
                    <div >
                        <p className="font-mono text-[10px] upperecase tracking-[0.2em] text-black/35">
                        Explore the weather map
                        </p>
                        <h2 className="font mono text-[10px] uppercase tracking-[0.2em] text-black/35">
                        weather map
                        </h2>
                        </div>
                        
                    </div>
                </div>
            </div>
        </section>
    )
