import {
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  Umbrella,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const overviewStats = [
  {
    label: "Temperature",
    value: "30°",
    subtext: "High today",
    icon: Thermometer,
  },
  {
    label: "Rain Chance",
    value: "55%",
    subtext: "Peak probability",
    icon: CloudRain,
  },
  {
    label: "Humidity",
    value: "74%",
    subtext: "Current level",
    icon: Droplets,
  },
  {
    label: "Wind",
    value: "12 km/h",
    subtext: "Southwest",
    icon: Wind,
  },
];

function WeatherOverview() {
  return (
    <section className="w-full bg-[#f7f7f3] py-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
            At a Glance
          </p>

          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Weather Overview
          </h2>
        </div>

        {/* Main Overview */}
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Summary Card */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#171717] p-6 text-white sm:p-8">

            {/* Decorative */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -right-4 top-10 h-40 w-40 rounded-full border border-white/5" />

            {/* Top */}
            <div className="relative flex items-start justify-between">

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Today's Overview
                </p>

                <h3 className="mt-3 max-w-xl text-2xl font-medium leading-tight sm:text-3xl">
                  Warm with increasing chances of rain later today.
                </h3>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 sm:flex">
                <Sun
                  size={23}
                  strokeWidth={1.5}
                />
              </div>

            </div>

            {/* Temperature Range */}
            <div className="relative mt-10 flex items-end gap-6">

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/35">
                  High
                </p>

                <div className="mt-1 flex items-center gap-2">
                  <ArrowUp
                    size={15}
                    strokeWidth={1.7}
                  />

                  <span className="text-3xl font-light">
                    30°
                  </span>
                </div>
              </div>

              <div className="h-10 w-px bg-white/10" />

              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/35">
                  Low
                </p>

                <div className="mt-1 flex items-center gap-2">
                  <ArrowDown
                    size={15}
                    strokeWidth={1.7}
                  />

                  <span className="text-3xl font-light">
                    24°
                  </span>
                </div>
              </div>

            </div>

            {/* Message */}
            <div className="relative mt-8 rounded-2xl bg-white/[0.06] p-4">

              <div className="flex items-start gap-3">

                <Umbrella
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-white/50"
                />

                <p className="text-sm leading-relaxed text-white/55">
                  Rain probability rises through the afternoon.
                  Consider carrying an umbrella if you're heading
                  outside later.
                </p>

              </div>

            </div>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">

            {overviewStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-black/10 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-black/20"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f1ed]">
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className="text-black/55"
                      />
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-wider text-black/25">
                      {stat.label}
                    </span>

                  </div>

                  <div className="mt-8">

                    <p className="text-2xl font-medium tracking-tight sm:text-3xl">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-[11px] text-black/35">
                      {stat.subtext}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Day Timeline */}
        <div className="mt-4 rounded-[26px] border border-black/10 bg-white p-5 sm:p-6">

          <div className="mb-6 flex items-center justify-between">

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-black/30">
                Day Timeline
              </p>

              <p className="mt-1 text-sm font-medium">
                How the day will change
              </p>
            </div>

            <p className="font-mono text-[10px] text-black/30">
              05 AM — 09 PM
            </p>

          </div>

          {/* Timeline */}
          <div className="relative">

            <div className="absolute left-0 right-0 top-5 h-px bg-black/10" />

            <div className="relative grid grid-cols-4 gap-3">

              <TimelineItem
                time="Morning"
                temperature="25°"
                description="Mostly clear"
                icon={Sun}
              />

              <TimelineItem
                time="Afternoon"
                temperature="30°"
                description="Partly cloudy"
                icon={Sun}
              />

              <TimelineItem
                time="Evening"
                temperature="27°"
                description="Rain possible"
                icon={CloudRain}
              />

              <TimelineItem
                time="Night"
                temperature="25°"
                description="Cloudy"
                icon={CloudRain}
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function TimelineItem({
  time,
  temperature,
  description,
  icon: Icon,
}) {
  return (
    <div className="relative">

      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white">
        <Icon
          size={16}
          strokeWidth={1.6}
          className="text-black/55"
        />
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-wider text-black/30">
        {time}
      </p>

      <p className="mt-1 text-xl font-medium">
        {temperature}
      </p>

      <p className="mt-1 text-[10px] leading-relaxed text-black/35">
        {description}
      </p>

    </div>
  );
}

export default WeatherOverview;