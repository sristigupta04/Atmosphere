import {
  Sun,
  CloudRain,
  Wind,
  Umbrella,
  Shirt,
  Car,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const timeline = [
  {
    time: "Morning",
    hour: "05:42 AM – 12 PM",
    temperature: "25°",
    condition: "Mostly Clear",
    description:
      "A comfortable start to the day with mild temperatures and limited cloud cover.",
    icon: Sun,
  },
  {
    time: "Afternoon",
    hour: "12 PM – 05 PM",
    temperature: "30°",
    condition: "Partly Cloudy",
    description:
      "Warm conditions with increasing clouds and a growing chance of precipitation.",
    icon: Sun,
  },
  {
    time: "Evening",
    hour: "05 PM – 08 PM",
    temperature: "27°",
    condition: "Rain Possible",
    description:
      "Rain chances increase through the evening. Winds may become slightly stronger.",
    icon: CloudRain,
  },
  {
    time: "Night",
    hour: "08 PM – 05 AM",
    temperature: "25°",
    condition: "Cloudy",
    description:
      "Cloudy skies continue overnight with humid conditions and occasional rain.",
    icon: CloudRain,
  },
];

const recommendations = [
  {
    icon: Umbrella,
    title: "Carry an umbrella",
    description: "Rain chances increase later today.",
  },
  {
    icon: Shirt,
    title: "Light clothing",
    description: "Warm and humid conditions are expected.",
  },
  {
    icon: Wind,
    title: "Watch the wind",
    description: "Winds may reach 17 km/h this evening.",
  },
  {
    icon: Car,
    title: "Plan travel early",
    description: "Evening rain could affect visibility.",
  },
];

function DailySummary() {
  return (
    <section className="w-full bg-[#f7f7f3] pb-14 pt-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-end justify-between">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
              Final Outlook
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Daily Summary
            </h2>
          </div>

          <div className="hidden items-center gap-2 text-black/35 sm:flex">
            <Clock3
              size={15}
              strokeWidth={1.7}
            />

            <span className="text-sm">
              Today
            </span>
          </div>

        </div>

        {/* Main Summary */}
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Summary Card */}
          <div className="rounded-[28px] bg-[#171717] p-6 text-white sm:p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <CheckCircle2
                  size={19}
                  strokeWidth={1.6}
                />
              </div>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                  Today's Takeaway
                </p>

                <p className="mt-1 text-sm text-white/55">
                  Patna · Friday
                </p>
              </div>

            </div>

            <h3 className="mt-8 max-w-2xl text-3xl font-light leading-tight tracking-tight sm:text-4xl">
              A warm and humid day with increasing rain chances
              toward the evening.
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
              Temperatures will reach around 30°C during the
              afternoon before cooling gradually overnight.
              Cloud cover and precipitation chances increase
              later in the day.
            </p>

            {/* Key Numbers */}
            <div className="mt-9 grid grid-cols-3 gap-2 sm:max-w-md">

              <SummaryNumber
                label="High"
                value="30°"
              />

              <SummaryNumber
                label="Low"
                value="24°"
              />

              <SummaryNumber
                label="Rain"
                value="55%"
              />

            </div>

          </div>

          {/* Recommendations */}
          <div className="rounded-[28px] border border-black/10 bg-white p-6 sm:p-7">

            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-black/30">
              What to Expect
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Today's recommendations
            </h3>

            <div className="mt-6 space-y-3">

              {recommendations.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl border border-black/5 bg-[#f7f7f3] p-4"
                  >

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className="text-black/55"
                      />
                    </div>

                    <div className="min-w-0">

                      <p className="text-sm font-medium">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[11px] leading-relaxed text-black/40">
                        {item.description}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

        {/* Day Timeline */}
        <div className="mt-4 overflow-hidden rounded-[28px] border border-black/10 bg-white">

          <div className="border-b border-black/5 px-5 py-5 sm:px-7">

            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-black/30">
              Full Day
            </p>

            <p className="mt-1 text-sm font-medium">
              Today's weather timeline
            </p>

          </div>

          <div className="grid divide-y divide-black/5 md:grid-cols-2 md:divide-x md:divide-y-0">

            {timeline.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.time}
                  className="group p-5 transition hover:bg-[#f7f7f3] sm:p-6"
                >

                  <div className="flex items-start justify-between">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f1ed]">
                        <Icon
                          size={18}
                          strokeWidth={1.6}
                        />
                      </div>

                      <div>

                        <p className="text-sm font-semibold">
                          {item.time}
                        </p>

                        <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-black/30">
                          {item.hour}
                        </p>

                      </div>

                    </div>

                    <p className="text-2xl font-light">
                      {item.temperature}
                    </p>

                  </div>

                  <p className="mt-5 text-sm font-medium text-black/65">
                    {item.condition}
                  </p>

                  <p className="mt-2 text-[11px] leading-6 text-black/40">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* Footer */}
        <div className="mt-5 flex flex-col gap-2 border-t border-black/5 px-1 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[10px] text-black/30">
            Weather information is updated periodically.
          </p>

          <p className="font-mono text-[9px] uppercase tracking-wider text-black/25">
            Patna · °C
          </p>

        </div>

      </div>
    </section>
  );
}

function SummaryNumber({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-4">

      <p className="font-mono text-[8px] uppercase tracking-wider text-white/30">
        {label}
      </p>

      <p className="mt-2 text-xl font-light">
        {value}
      </p>

    </div>
  );
}

export default DailySummary;