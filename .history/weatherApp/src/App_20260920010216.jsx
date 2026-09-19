import { useEffect, useState } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

// Components
import Header from "./components/Header/Header";
import LocationBar from "./components/LocationBar";
import Location from "./components/Location";
import MainWeather from "./components/MainWeather";
import HourlyNavigation from "./components/HourlyNavigation";
import HourlyForecast from "./components/Hourlyforecast";
import WeatherDetails from "./components/weatherdetail";
import WeatherMap from "./components/WeatherMap";
import DailyForecast from "./components/DailyForecast";
import WeatherOverview from "./components/WeatherOverview";
import WeatherTrend from "./components/WeatherTrend";
import ClimateInfo from "./components/climateInfo";
import DailySummary from "./components/DailySummary";

// API
import { getWeather } from "./services/Api";

const DEFAULT_LOCATION = {
  latitude: 25.5941,
  longitude: 85.1376,
  name: "Patna",
  country: "India",
  admin1: "Bihar",
  timezone: "Asia/Kolkata",
};

function App() {
  // --------------------------------------------------
  // LOCATION
  // --------------------------------------------------

  const [location, setLocation] = useState(DEFAULT_LOCATION);

  // --------------------------------------------------
  // WEATHER
  // --------------------------------------------------

  const [weather, setWeather] = useState(null);

  // --------------------------------------------------
  // PREFERENCES
  // --------------------------------------------------

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("weather-unit") || "C";
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("weather-theme") === "dark";
  });

  // --------------------------------------------------
  // UI STATE
  // --------------------------------------------------

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedHourIndex, setSelectedHourIndex] =
    useState(null);

  // --------------------------------------------------
  // SAVE PREFERENCES
  // --------------------------------------------------

  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem(
      "weather-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // --------------------------------------------------
  // FETCH WEATHER
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        setLoading(true);
        setError("");

        const temperatureUnit =
          unit === "C" ? "celsius" : "fahrenheit";

        const data = await getWeather(
          location.latitude,
          location.longitude,
          temperatureUnit
        );

        // Ignore old request if user changed location
        // while previous request was still running.
        if (cancelled) return;

        setWeather(data);
        setSelectedHourIndex(null);
      } catch (err) {
        if (cancelled) return;

        console.error(
          "Weather loading error:",
          err
        );

        setError(
          "Unable to load weather data. Please try again."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [
    location.latitude,
    location.longitude,
    unit,
  ]);

  // --------------------------------------------------
  // LOCATION SELECT
  // --------------------------------------------------

  const handleLocationSelect = (newLocation) => {
    setLocation(newLocation);
    setError("");
  };

  // --------------------------------------------------
  // HOURLY SELECT
  // --------------------------------------------------

  const handleHourChange = (hourIndex) => {
    setSelectedHourIndex(hourIndex);
  };

  // --------------------------------------------------
  // RETRY
  // --------------------------------------------------

  const handleRetry = () => {
    // Changing location object reference forces a fresh
    // effect while keeping the same coordinates.
    setLocation((current) => ({
      ...current,
    }));
  };

  // --------------------------------------------------
  // SECTION WRAPPER
  // --------------------------------------------------

  const sectionClass =
    "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8";

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        darkMode
          ? "bg-[#0d0f10] text-white"
          : "bg-[#f5f5f1] text-[#171717]"
      }`}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <Header />

      {/* =================================================
          LOCATION BAR
      ================================================= */}

      <LocationBar
        onLocationSelect={handleLocationSelect}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main
        className={`relative transition-opacity duration-300 ${
          loading && !weather
            ? "opacity-70"
            : "opacity-100"
        }`}
      >
        {/* ---------------------------------------------
            LOCATION
        --------------------------------------------- */}

        <section
          id="location"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <Location
              location={location}
              weather={weather}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            MAIN WEATHER
        --------------------------------------------- */}

        <section
          id="main-weather"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <MainWeather
              location={location}
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            HOURLY
        --------------------------------------------- */}

        <section
          id="hourly"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <HourlyNavigation
              weather={weather}
              onHourChange={handleHourChange}
            />

            <HourlyForecast
              weather={weather}
              unit={unit}
              selectedHourIndex={selectedHourIndex}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            WEATHER DETAILS
        --------------------------------------------- */}

        <section
          id="weather-details"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <WeatherDetails
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            WEATHER MAP
        --------------------------------------------- */}

        <section
          id="weather-map"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <WeatherMap
              location={location}
              weather={weather}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            DAILY FORECAST
        --------------------------------------------- */}

        <section
          id="daily-forecast"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <DailyForecast
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            WEATHER OVERVIEW
        --------------------------------------------- */}

        <section>
          <div className={sectionClass}>
            <WeatherOverview
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            WEATHER TRENDS
        --------------------------------------------- */}

        <section
          id="weather-trends"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <WeatherTrend
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            CLIMATE INFORMATION
        --------------------------------------------- */}

        <section>
          <div className={sectionClass}>
            <ClimateInfo
              location={location}
              weather={weather}
            />
          </div>
        </section>

        {/* ---------------------------------------------
            DAILY SUMMARY
        --------------------------------------------- */}

        <section
          id="daily-summary"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <DailySummary
              weather={weather}
              unit={unit}
            />
          </div>
        </section>
      </main>

      {/* =================================================
          LOADING INDICATOR
      ================================================= */}

      {loading && weather && (
        <div className="fixed bottom-5 right-5 z-[300]">
          <div
            className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs shadow-xl backdrop-blur-xl ${
              darkMode
                ? "border-white/10 bg-[#181b1d]/90 text-white"
                : "border-black/5 bg-white/90 text-[#171717]"
            }`}
          >
            <Loader2
              size={14}
              className="animate-spin"
            />

            <span>
              Updating {location.name}...
            </span>
          </div>
        </div>
      )}

      {/* =================================================
          INITIAL LOADING
      ================================================= */}

      {loading && !weather && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center pointer-events-none">
          <div
            className={`flex items-center gap-3 rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl ${
              darkMode
                ? "border-white/10 bg-[#17191b]/90"
                : "border-black/5 bg-white/90"
            }`}
          >
            <Loader2
              size={18}
              className="animate-spin"
            />

            <div>
              <p className="text-sm font-medium">
                Loading weather
              </p>

              <p
                className={`text-[11px] ${
                  darkMode
                    ? "text-white/40"
                    : "text-black/40"
                }`}
              >
                Getting the latest forecast...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          ERROR
      ================================================= */}

      {error && !loading && (
        <div className="fixed bottom-5 right-5 z-[300]">
          <div
            className={`w-[320px] rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${
              darkMode
                ? "border-red-400/10 bg-[#191b1d]/95"
                : "border-red-500/10 bg-white/95"
            }`}
          >
            <div className="flex gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  darkMode
                    ? "bg-red-400/10 text-red-300"
                    : "bg-red-50 text-red-500"
                }`}
              >
                <AlertCircle size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium">
                  Weather unavailable
                </p>

                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    darkMode
                      ? "text-white/45"
                      : "text-black/45"
                  }`}
                >
                  {error}
                </p>

                <button
                  type="button"
                  onClick={handleRetry}
                  className={`mt-3 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition ${
                    darkMode
                      ? "bg-white text-black hover:bg-white/90"
                      : "bg-[#171717] text-white hover:bg-black/80"
                  }`}
                >
                  <RefreshCw size={13} />
                  Try again
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          BACK TO TOP
      ================================================= */}

      <button
        type="button"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        aria-label="Back to top"
        className={`fixed bottom-5 left-5 z-[200] hidden h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition hover:-translate-y-1 sm:flex ${
          darkMode
            ? "border-white/10 bg-white/10 text-white hover:bg-white/15"
            : "border-black/5 bg-white/80 text-black hover:bg-white"
        }`}
      >
        ↑
      </button>
    </div>
  );
}

export default App;