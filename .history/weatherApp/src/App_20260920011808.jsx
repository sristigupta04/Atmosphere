import { useEffect, useState } from "react";
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  ArrowUp,
} from "lucide-react";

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
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [weather, setWeather] = useState(null);

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("weather-unit") || "C";
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("weather-theme") === "dark";
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedHourIndex, setSelectedHourIndex] = useState(null);
  const [retryKey, setRetryKey] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem(
      "weather-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadWeather = async () => {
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

        if (cancelled) return;

        setWeather(data);
        setSelectedHourIndex(null);
      } catch (err) {
        if (cancelled) return;

        console.error("Weather loading error:", err);

        setError(
          "Unable to load weather data. Please try again."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [
    location.latitude,
    location.longitude,
    unit,
    retryKey,
  ]);

  const handleLocationSelect = (newLocation) => {
    setLocation(newLocation);
    setError("");
    setSelectedHourIndex(null);
  };

  const handleHourChange = (hourIndex) => {
    setSelectedHourIndex(hourIndex);
  };

  const handleRetry = () => {
    setRetryKey((value) => value + 1);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const sectionClass =
    "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8";

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        darkMode
          ? "bg-[#0b0d0e] text-white"
          : "bg-[#f6f7f4] text-[#171717]"
      }`}
    >
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
        onLocationSelect={handleLocationSelect}
      />

      <LocationBar
        onLocationSelect={handleLocationSelect}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      <main
        className={`relative transition-opacity duration-300 ${
          loading && !weather
            ? "opacity-70"
            : "opacity-100"
        }`}
      >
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

        <section id="weather-overview">
          <div className={sectionClass}>
            <WeatherOverview
              weather={weather}
              unit={unit}
            />
          </div>
        </section>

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

        <section
          id="climate-info"
          className="scroll-mt-24"
        >
          <div className={sectionClass}>
            <ClimateInfo
              location={location}
              weather={weather}
            />
          </div>
        </section>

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

      {loading && !weather && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/5 backdrop-blur-[2px]">
          <div
            className={`flex items-center gap-3 rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl ${
              darkMode
                ? "border-white/10 bg-[#17191b]/95"
                : "border-black/5 bg-white/95"
            }`}
          >
            <Loader2
              size={19}
              className="animate-spin"
            />

            <div>
              <p className="text-sm font-semibold">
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
                <p className="text-sm font-semibold">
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
                  className={`mt-3 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 ${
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

      {showTopButton && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`fixed bottom-5 left-5 z-[200] flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition hover:-translate-y-1 ${
            darkMode
              ? "border-white/10 bg-white/10 text-white hover:bg-white/15"
              : "border-black/5 bg-white/85 text-black hover:bg-white"
          }`}
        >
          <ArrowUp size={16} />
        </button>
      )}
    </div>
  );
}

export default App;