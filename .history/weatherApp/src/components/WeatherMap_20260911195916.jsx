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
                        <div className="hidden items-center gap-2 text-black/35 sm:flex">
                        <Map size={16}  strokeWidth={1.7}/>
                        <span className="text-[10px] uppercase tracking-[0.2em]">Weather Map</span>
                    </div>
                </div>
                {/* map container */}

                <div className="relative h-[520px] overflow-hidden rounded-[28px] border border-black/10 bg-[#ee7e6df]">
                {/* fake map */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: `
                  linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)
                `,
                backgroundSize: "70px 70px",
              }} />

              {/* map region */}
              <div className="absolute -left-20 top-20 h-72 w-[55%] rotate-[-12deg] rounded-[45%] border border-black/10 bg-white/20" />
              <div className="absolute -right-[-80px] top-[-30px] h-80 w-[50%] rotate-[18deg] rounded-[40%] border border-black/10 bg-white/20" />
               <div className="absolute bottom-[-120px] left-[25%] h-72 w-[55%] rotate-[8deg] rounded-[45%] border border-black/10 bg-white/20" />

            {/* Roads */}
            <div className="absolute left-[-5%] top-[40%] h-[2px] w-[110%] rotate-[8deg] bg-black/10" />

            <div className="absolute left-[15%] top-[-10%] h-[120%] w-[2px] rotate-[20deg] bg-black/10" />

            <div className="absolute left-[55%] top-[-10%] h-[120%] w-[2px] rotate-[-14deg] bg-black/10" />

            <div className="absolute left-[-5%] top-[70%] h-[2px] w-[110%] rotate-[-5deg] bg-black/10" />

  {/* Precipitation Zones */}
            {activeLayer === "precipitation" && (
              <>
                <div className="absolute left-[15%] top-[25%] h-36 w-52 rounded-full bg-black/[0.04] blur-2xl" />

                <div className="absolute right-[20%] top-[35%] h-44 w-60 rounded-full bg-black/[0.07] blur-2xl" />

                <div className="absolute bottom-[20%] left-[40%] h-32 w-48 rounded-full bg-black/[0.05] blur-2xl" />
              </>
            )}

            {/* Wind Lines */}
            {activeLayer === "wind" && (
              <div className="absolute inset-0 opacity-30">

                <div className="absolute left-[10%] top-[25%] w-[75%] border-t border-dashed border-black" />

                <div className="absolute left-[20%] top-[40%] w-[65%] border-t border-dashed border-black" />

                <div className="absolute left-[5%] top-[60%] w-[80%] border-t border-dashed border-black" />

                <div className="absolute left-[30%] top-[75%] w-[55%] border-t border-dashed border-black" />

              </div>
            )}

            {/* Temperature Zones */}
            {activeLayer === "temperature" && (
              <>
                <div className="absolute left-[8%] top-[18%] h-44 w-44 rounded-full bg-black/[0.06] blur-3xl" />

                <div className="absolute right-[12%] top-[25%] h-56 w-56 rounded-full bg-black/[0.1] blur-3xl" />

                <div className="absolute bottom-[12%] left-[35%] h-48 w-48 rounded-full bg-black/[0.05] blur-3xl" />
              </>
            )}

            {/* Humidity Zones */}
            {activeLayer === "humidity" && (
              <>
                <div className="absolute left-[18%] top-[30%] h-48 w-64 rounded-full bg-black/[0.06] blur-3xl" />

                <div className="absolute right-[18%] bottom-[20%] h-56 w-56 rounded-full bg-black/[0.08] blur-3xl" />
              </>
            )}

          </div>

          {/* Top Map Controls */}
          <div className="absolute left-5 right-5 top-5 z-20 flex items-start justify-between gap-4">

            {/* Layer Selector */}
            <div className="flex max-w-[calc(100%-70px)] gap-2 overflow-x-auto rounded-2xl border border-black/10 bg-white/80 p-2 backdrop-blur-md">

              {mapLayers.map((layer) => {
                const Icon = layer.icon;
                const isActive = activeLayer === layer.id;

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs transition ${
                      isActive
                        ? "bg-[#171717] text-white"
                        : "text-black/50 hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    <Icon size={14} strokeWidth={1.7} />

                    {layer.label}
                  </button>
                );
              })}

            </div>

            {/* Locate */}
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/80 backdrop-blur-md transition hover:bg-white"
              title="Locate me"
            >
              <LocateFixed size={18} strokeWidth={1.7} />
            </button>

          </div>

          {/* Center Location */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">

            <div className="absolute -inset-12 rounded-full border border-black/10" />

            <div className="absolute -inset-6 rounded-full border border-black/15" />

            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-white shadow-xl">

              <ActiveIcon
                size={19}
                strokeWidth={1.7}
              />

            </div>

          </div>

          {/* City Label */}
          <div className="absolute left-1/2 top-[calc(50%+45px)] z-10 -translate-x-1/2">

            <div className="rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-medium shadow-sm backdrop-blur-md">
              Patna
            </div>

          </div>

          {/* Zoom Controls */}
          <div className="absolute bottom-5 left-5 z-20 flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white/80 backdrop-blur-md">

            <button
              type="button"
              onClick={increaseZoom}
              className="flex h-10 w-10 items-center justify-center border-b border-black/10 transition hover:bg-black/5"
              aria-label="Zoom in"
            >
              <Plus size={17} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={decreaseZoom}
              className="flex h-10 w-10 items-center justify-center transition hover:bg-black/5"
              aria-label="Zoom out"
            >
              <Minus size={17} strokeWidth={1.8} />
            </button>

          </div>

          {/* Bottom Information */}
          <div className="absolute bottom-5 left-[70px] right-5 z-20 flex items-center justify-between rounded-2xl border border-black/10 bg-white/80 p-4 backdrop-blur-md">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-white">
                <ActiveIcon
                  size={16}
                  strokeWidth={1.7}
                />
              </div>

              <div>
                <p className="text-sm font-medium">
                  {activeLayerData?.label}
                </p>

                <p className="mt-0.5 text-[10px] text-black/40">
                  Live weather layer · Patna
                </p>
              </div>

            </div>

            <div className="hidden text-right sm:block">

              <p className="font-mono text-[10px] uppercase tracking-wider text-black/30">
                Zoom
              </p>

              <p className="mt-0.5 text-sm font-medium">
                {zoom}
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WeatherMaps;
                    </div>
                    </div>
                </div>
            </div>
        </section>
    )
