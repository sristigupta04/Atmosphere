import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import { useState } from "react";

const timeSlots = [
  "12 AM",
  "3 AM",
  "6 AM",
  "9 AM",
  "12 PM",
  "3 PM",
  "6 PM",
  "9 PM",
];

function HourlyNavigation() {
  const [activeTime, setActiveTime] = useState("12 PM");

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-center justify-between">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
              Forecast
            </p>

            <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#171717]">
              Hourly
            </h2>
          </div>

          {/* Date */}
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm text-black/70 transition hover:bg-black/5 sm:flex"
          >
            <CalendarDays size={16} strokeWidth={1.8} />

            <span>Today</span>
          </button>

        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center gap-2">

          {/* Previous */}
          <button
            type="button"
            aria-label="Previous hours"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black/60 transition hover:bg-black/5 hover:text-black"
          >
            <ChevronLeft size={18} strokeWidth={1.8} />
          </button>

          {/* Time Slots */}
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 scrollbar-hide">

            {timeSlots.map((time) => {
              const isActive = activeTime === time;

              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => setActiveTime(time)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-all duration-200 ${
                    isActive
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-black/10 bg-white text-black/55 hover:border-black/20 hover:text-black"
                  }`}
                >
                  {time}
                </button>
              );
            })}

          </div>

          {/* Next */}
          <button
            type="button"
            aria-label="Next hours"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black/60 transition hover:bg-black/5 hover:text-black"
          >
            <ChevronRight size={18} strokeWidth={1.8} />
          </button>

        </div>

      </div>
    </section>
  );
}

export default HourlyNavigation;