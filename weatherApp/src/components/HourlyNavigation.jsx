import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
} from "lucide-react";

function HourlyNavigation({ weather, onHourChange }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const hasWeather =
    !!weather?.hourly?.time?.length &&
    !!weather?.current;

  const hourly = weather?.hourly;
  const current = weather?.current;

  const currentIndex = hasWeather
    ? hourly.time.findIndex(
        (time) => time >= current.time
      )
    : -1;

  const startIndex =
    currentIndex >= 0 ? currentIndex : 0;

  const availableHours = hasWeather
    ? hourly.time
        .slice(startIndex, startIndex + 24)
        .map((time, index) => ({
          time,
          index: startIndex + index,
        }))
    : [];

  useEffect(() => {
    if (!hasWeather) {
      setSelectedIndex(0);
      return;
    }

    setSelectedIndex(0);

    onHourChange?.(startIndex);
  }, [weather, hasWeather, startIndex, onHourChange]);

  const handleSelect = (index) => {
    if (!availableHours.length) return;

    const safeIndex = Math.min(
      Math.max(index, 0),
      availableHours.length - 1
    );

    setSelectedIndex(safeIndex);

    onHourChange?.(
      availableHours[safeIndex]?.index ?? startIndex
    );
  };

  const movePrevious = () => {
    handleSelect(selectedIndex - 1);
  };

  const moveNext = () => {
    handleSelect(selectedIndex + 1);
  };

  if (!hasWeather) {
    return (
      <section className="w-full bg-[#f6f7f4]">
        <div className="mx-auto flex w-full max-w-[1440px] gap-2 px-4 py-4 sm:px-6 lg:px-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-10 min-w-[72px] animate-pulse rounded-full bg-white"
            />
          ))}
        </div>
      </section>
    );
  }

  const navigationItems = [
    { label: "Now", index: 0 },
    { label: "+3h", index: 3 },
    { label: "+6h", index: 6 },
    { label: "+9h", index: 9 },
    { label: "+12h", index: 12 },
    { label: "+18h", index: 18 },
    { label: "+24h", index: 23 },
  ];

  return (
    <section className="w-full bg-[#f6f7f4]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 rounded-[22px] border border-black/[0.06] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">

          <button
            type="button"
            onClick={movePrevious}
            disabled={selectedIndex === 0}
            aria-label="Previous hour"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-[#f8f8f5] text-[#222] transition-all hover:border-black/20 hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronLeft
              size={17}
              strokeWidth={1.8}
            />
          </button>

          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto scrollbar-hide">
            {navigationItems.map((item) => {
              const disabled =
                item.index >= availableHours.length;

              const active =
                selectedIndex === item.index;

              return (
                <button
                  key={item.label}
                  type="button"
                  disabled={disabled}
                  onClick={() =>
                    handleSelect(item.index)
                  }
                  className={`relative flex min-w-[70px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-200 sm:min-w-[82px] ${
                    active
                      ? "border-[#171717] bg-[#171717] text-white shadow-[0_5px_15px_rgba(0,0,0,0.14)]"
                      : "border-black/[0.06] bg-[#fafaf8] text-black/40 hover:border-black/15 hover:bg-white hover:text-black"
                  } ${
                    disabled
                      ? "cursor-not-allowed opacity-20"
                      : ""
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}

                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={moveNext}
            disabled={
              selectedIndex >=
              availableHours.length - 1
            }
            aria-label="Next hour"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-[#f8f8f5] text-[#222] transition-all hover:border-black/20 hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
          >
            <ChevronRight
              size={17}
              strokeWidth={1.8}
            />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <Clock3
              size={11}
              strokeWidth={1.7}
              className="text-black/30"
            />

            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/30">
              Hourly timeline
            </span>
          </div>

          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/25">
            {selectedIndex + 1} /{" "}
            {availableHours.length}
          </span>
        </div>
      </div>
    </section>
  );
}

export default HourlyNavigation;