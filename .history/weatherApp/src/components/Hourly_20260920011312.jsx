import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { useEffect, useState } from "react";

function formatHour(time) {
  if (!time) return "--";

  const hour = Number(time.split("T")[1]?.split(":")[0]);

  if (Number.isNaN(hour)) return "--";

  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour} ${suffix}`;
}

function HourlyNavigation({
  weather,
  onHourChange,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!weather?.hourly?.time?.length || !weather?.current) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-hidden">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-10 min-w-[75px] animate-pulse rounded-full bg-white"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const { hourly, current } = weather;

  const currentIndex = hourly.time.findIndex(
    (time) => time >= current.time
  );

  const startIndex = currentIndex >= 0 ? currentIndex : 0;

  const availableHours = hourly.time
    .slice(startIndex, startIndex + 24)
    .map((time, index) => ({
      time,
      actualIndex: startIndex + index,
    }));

  const visibleHours = availableHours.filter(
    (_, index) => index % 3 === 0
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [weather]);

  const handleSelect = (index) => {
    if (!availableHours[index]) return;

    setSelectedIndex(index);

    onHourChange?.(
      availableHours[index].actualIndex
    );
  };

  const movePrevious = () => {
    const newIndex = Math.max(
      selectedIndex - 3,
      0
    );

    handleSelect(newIndex);
  };

  const moveNext = () => {
    const newIndex = Math.min(
      selectedIndex + 3,
      availableHours.length - 1
    );

    handleSelect(newIndex);
  };

  const today = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
    }
  );

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-black/35">
              Forecast Timeline
            </p>

            <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#171717]">
              Hourly
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-black/[0.06] bg-white px-3 py-2 shadow-sm">
            <CalendarDays
              size={14}
              strokeWidth={1.7}
              className="text-black/45"
            />

            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-black/50">
              {today}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-5 flex items-center gap-2">

          {/* Previous */}
          <button
            type="button"
            onClick={movePrevious}
            disabled={selectedIndex === 0}
            aria-label="Previous hours"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-white text-black/55 transition-all hover:border-black/15 hover:bg-[#171717] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft
              size={17}
              strokeWidth={1.8}
            />
          </button>

          {/* Time Slots */}
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {visibleHours.map((item) => {
              const index = availableHours.findIndex(
                (hour) =>
                  hour.actualIndex === item.actualIndex
              );

              const isActive =
                selectedIndex === index;

              return (
                <button
                  key={item.time}
                  type="button"
                  onClick={() => handleSelect(index)}
                  className={`relative flex min-w-[82px] shrink-0 items-center justify-center rounded-full border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-all duration-200 ${
                    isActive
                      ? "border-[#171717] bg-[#171717] text-white shadow-[0_5px_15px_rgba(0,0,0,0.12)]"
                      : "border-black/[0.06] bg-white text-black/45 hover:border-black/15 hover:text-black"
                  }`}
                >
                  {isActive && (
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-white" />
                  )}

                  {index === 0
                    ? "Now"
                    : formatHour(item.time)}
                </button>
              );
            })}
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={moveNext}
            disabled={
              selectedIndex >=
              availableHours.length - 1
            }
            aria-label="Next hours"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-white text-black/55 transition-all hover:border-black/15 hover:bg-[#171717] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronRight
              size={17}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* Status */}
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/25">
            3-hour intervals
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/25">
            {selectedIndex + 1} / {availableHours.length}
          </span>
        </div>
      </div>
    </section>
  );
}

export default HourlyNavigation;