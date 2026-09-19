import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function HourlyNavigation({
  weather,
  onHourChange,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!weather?.hourly || !weather?.current) {
    return (
      <section className="w-full bg-[#f7f7f3]">
        <div className="mx-auto flex w-full max-w-[1440px] gap-2 px-4 py-5 sm:px-6 lg:px-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-10 w-20 animate-pulse rounded-full bg-white"
            />
          ))}
        </div>
      </section>
    );
  }

  const { hourly, current } = weather;

  const currentIndex = hourly.time.findIndex(
    (time) => time >= current.time
  );

  const startIndex =
    currentIndex >= 0 ? currentIndex : 0;

  const availableHours = hourly.time
    .slice(startIndex, startIndex + 24)
    .map((time, index) => ({
      time,
      index: startIndex + index,
    }));

  const navigationItems = [
    {
      label: "Now",
      index: 0,
    },
    {
      label: "+3h",
      index: 3,
    },
    {
      label: "+6h",
      index: 6,
    },
    {
      label: "+9h",
      index: 9,
    },
    {
      label: "+12h",
      index: 12,
    },
    {
      label: "+18h",
      index: 18,
    },
    {
      label: "+24h",
      index: 23,
    },
  ];

  const handleSelect = (index) => {
    const safeIndex = Math.min(
      index,
      availableHours.length - 1
    );

    setSelectedIndex(safeIndex);

    if (onHourChange) {
      onHourChange(
        availableHours[safeIndex]?.index ?? startIndex
      );
    }
  };

  const movePrevious = () => {
    const newIndex = Math.max(
      selectedIndex - 1,
      0
    );

    handleSelect(newIndex);
  };

  const moveNext = () => {
    const newIndex = Math.min(
      selectedIndex + 1,
      availableHours.length - 1
    );

    handleSelect(newIndex);
  };

  return (
    <section className="w-full bg-[#f7f7f3]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center gap-2 px-4 py-5 sm:px-6 lg:px-8">

        {/* Previous */}
        <button
          type="button"
          onClick={movePrevious}
          disabled={selectedIndex === 0}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition hover:border-black/25 disabled:cursor-not-allowed disabled:opacity-30"
          aria-label="Previous hour"
        >
          <ChevronLeft
            size={17}
            strokeWidth={1.7}
          />
        </button>

        {/* Navigation */}
        <div className="flex flex-1 gap-2 overflow-x-auto scrollbar-hide">

          {navigationItems.map((item) => {
            const disabled =
              item.index >= availableHours.length;

            return (
              <button
                key={item.label}
                type="button"
                disabled={disabled}
                onClick={() =>
                  handleSelect(item.index)
                }
                className={`shrink-0 rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider transition ${
                  selectedIndex === item.index
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-black/10 bg-white text-black/45 hover:border-black/25"
                } ${
                  disabled
                    ? "cursor-not-allowed opacity-30"
                    : ""
                }`}
              >
                {item.label}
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
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition hover:border-black/25 disabled:cursor-not-allowed disabled:opacity-30"
          aria-label="Next hour"
        >
          <ChevronRight
            size={17}
            strokeWidth={1.7}
          />
        </button>

      </div>
    </section>
  );
}

export default HourlyNavigation;