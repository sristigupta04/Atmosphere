import {
  TrendingUp,
  TrendingDown,
  Thermometer,
  CloudRain,
  Wind,
  Droplets,
} from "lucide-react";

const temperatureData = [
  { day: "Fri", high: 30, low: 24 },
  { day: "Sat", high: 29, low: 23 },
  { day: "Sun", high: 30, low: 24 },
  { day: "Mon", high: 32, low: 25 },
  { day: "Tue", high: 33, low: 25 },
  { day: "Wed", high: 30, low: 24 },
  { day: "Thu", high: 28, low: 23 },
];

const rainData = [
  { day: "Fri", value: 20 },
  { day: "Sat", value: 55 },
  { day: "Sun", value: 35 },
  { day: "Mon", value: 18 },
  { day: "Tue", value: 22 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 72 },
];

const windData = [
  { day: "Fri", value: 12 },
  { day: "Sat", value: 14 },
  { day: "Sun", value: 11 },
  { day: "Mon", value: 10 },
  { day: "Tue", value: 13 },
  { day: "Wed", value: 17 },
  { day: "Thu", value: 15 },
];

const humidityData = [
  { day: "Fri", value: 74 },
  { day: "Sat", value: 78 },
  { day: "Sun", value: 76 },
  { day: "Mon", value: 69 },
  { day: "Tue", value: 67 },
  { day: "Wed", value: 81 },
  { day: "Thu", value: 84 },
];

function WeatherTrends() {
  return (
    <section className="w-full bg-[#f7f7f3] py-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-end justify-between">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/35">
              Patterns
            </p>

            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              Weather Trends
            </h2>
          </div>

          <p className="hidden text-sm text-black/35 sm:block">
            Next 7 days
          </p>

        </div>

        {/* Temperature Trend */}
        <TemperatureChart />

        {/* Small Trend Cards */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">

          <TrendCard
            title="Precipitation"
            value="72%"
            description="Highest chance Thursday"
            icon={CloudRain}
            trend="up"
          >
            <MiniBarChart data={rainData} />
          </TrendCard>

          <TrendCard
            title="Wind"
            value="17 km/h"
            description="Peak wind Wednesday"
            icon={Wind}
            trend="up"
          >
            <MiniBarChart data={windData} />
          </TrendCard>

          <TrendCard
            title="Humidity"
            value="84%"
            description="Highest level Thursday"
            icon={Droplets}
            trend="up"
          >
            <MiniBarChart data={humidityData} />
          </TrendCard>

        </div>

      </div>
    </section>
  );
}

/* ---------------------------------- */
/* Temperature Chart                  */
/* ---------------------------------- */

function TemperatureChart() {
  const width = 900;
  const height = 280;

  const chartLeft = 50;
  const chartRight = 30;
  const chartTop = 35;
  const chartBottom = 45;

  const chartWidth = width - chartLeft - chartRight;
  const chartHeight = height - chartTop - chartBottom;

  const maxTemp = 35;
  const minTemp = 20;

  const getX = (index) =>
    chartLeft +
    (index / (temperatureData.length - 1)) * chartWidth;

  const getY = (temperature) =>
    chartTop +
    ((maxTemp - temperature) / (maxTemp - minTemp)) *
      chartHeight;

  const highPoints = temperatureData
    .map((item, index) => `${getX(index)},${getY(item.high)}`)
    .join(" ");

  const lowPoints = temperatureData
    .map((item, index) => `${getX(index)},${getY(item.low)}`)
    .join(" ");

  return (
    <div className="overflow-hidden rounded-[28px] border border-black/10 bg-white p-5 sm:p-7">

      {/* Chart Header */}
      <div className="flex items-start justify-between">

        <div>
          <div className="flex items-center gap-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f1ed]">
              <Thermometer
                size={17}
                strokeWidth={1.7}
              />
            </div>

            <p className="text-sm font-medium">
              Temperature Trend
            </p>

          </div>

          <div className="mt-5 flex items-end gap-3">

            <span className="text-3xl font-medium tracking-tight">
              30°
            </span>

            <div className="mb-1 flex items-center gap-1 text-xs text-black/40">
              <TrendingUp size={13} />
              +3° this week
            </div>

          </div>
        </div>

        {/* Legend */}
        <div className="hidden items-center gap-4 sm:flex">

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />
            <span className="text-[10px] text-black/40">
              High
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-black/25" />
            <span className="text-[10px] text-black/40">
              Low
            </span>
          </div>

        </div>

      </div>

      {/* Chart */}
      <div className="mt-6 w-full overflow-x-auto">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[260px] min-w-[700px] w-full"
          preserveAspectRatio="none"
        >

          {/* Horizontal Grid */}
          {[20, 25, 30, 35].map((temperature) => {
            const y = getY(temperature);

            return (
              <g key={temperature}>

                <line
                  x1={chartLeft}
                  x2={width - chartRight}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-black/5"
                />

                <text
                  x="0"
                  y={y + 4}
                  fontSize="10"
                  fill="currentColor"
                  className="text-black/30"
                >
                  {temperature}°
                </text>

              </g>
            );
          })}

          {/* High Line */}
          <polyline
            points={highPoints}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#171717]"
          />

          {/* Low Line */}
          <polyline
            points={lowPoints}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="5 5"
            className="text-black/25"
          />

          {/* High Points */}
          {temperatureData.map((item, index) => (
            <g key={`high-${item.day}`}>

              <circle
                cx={getX(index)}
                cy={getY(item.high)}
                r="5"
                fill="currentColor"
                className="text-[#171717]"
              />

              <text
                x={getX(index)}
                y={getY(item.high) - 12}
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                className="text-black/55"
              >
                {item.high}°
              </text>

            </g>
          ))}

          {/* Low Points */}
          {temperatureData.map((item, index) => (
            <circle
              key={`low-${item.day}`}
              cx={getX(index)}
              cy={getY(item.low)}
              r="3"
              fill="currentColor"
              className="text-black/30"
            />
          ))}

          {/* Days */}
          {temperatureData.map((item, index) => (
            <text
              key={item.day}
              x={getX(index)}
              y={height - 12}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              className="text-black/35"
            >
              {item.day}
            </text>
          ))}

        </svg>

      </div>

    </div>
  );
}

/* ---------------------------------- */
/* Trend Card                         */
/* ---------------------------------- */

function TrendCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  children,
}) {
  return (
    <div className="rounded-[26px] border border-black/10 bg-white p-5">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f1ed]">
            <Icon
              size={17}
              strokeWidth={1.7}
            />
          </div>

          <p className="text-sm font-medium">
            {title}
          </p>

        </div>

        {trend === "up" ? (
          <TrendingUp
            size={16}
            className="text-black/30"
          />
        ) : (
          <TrendingDown
            size={16}
            className="text-black/30"
          />
        )}

      </div>

      <div className="mt-6">

        <p className="text-3xl font-medium tracking-tight">
          {value}
        </p>

        <p className="mt-1 text-[11px] text-black/35">
          {description}
        </p>

      </div>

      <div className="mt-5">
        {children}
      </div>

    </div>
  );
}

/* ---------------------------------- */
/* Mini Bar Chart                     */
/* ---------------------------------- */

function MiniBarChart({ data }) {
  const max = Math.max(...data.map((item) => item.value));

  return (
    <div className="flex h-20 items-end gap-2">

      {data.map((item) => {

        const height = Math.max(
          (item.value / max) * 100,
          8
        );

        return (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col justify-end"
          >

            <div
              className="w-full rounded-t-md bg-[#171717]/15 transition-all duration-200 hover:bg-[#171717]/30"
              style={{
                height: `${height}%`,
              }}
              title={`${item.day}: ${item.value}`}
            />

            <p className="mt-2 text-center font-mono text-[8px] text-black/25">
              {item.day}
            </p>

          </div>
        );
      })}

    </div>
  );
}

export default WeatherTrends;