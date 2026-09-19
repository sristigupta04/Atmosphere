import { useEffect, useState } from "react";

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
import { getWeather } from "./services/Api";
// API
import { getWeather } from "./services/weatherApi";

function App() {
  // Location
  const [location, setLocation] = useState({
    latitude: 25.5941,
    longitude: 85.1376,
    name: "Patna",
    country: "India",
    admin1: "Bihar",
    timezone: "Asia/Kolkata",
  });

  // Weather
  const [weather, setWeather] = useState(null);

  // Temperature unit
  const [unit, setUnit] = useState("C");

  // Dark mode
  const [darkMode, setDarkMode] = useState(false);

  // Loading
  const [loading, setLoading] = useState(true);

  // Error
  const [error, setError] = useState("");

  // Selected hourly forecast
  const [selectedHourIndex, setSelectedHourIndex] =
    useState(null);

  // Fetch weather
  useEffect(() => {
    async function loadWeather() {
      try {
        setLoading(true);
        setError("");

        const data = await getWeather(
          location.latitude,
          location.longitude,
          unit === "C" ? "celsius" : "fahrenheit"
        );

        setWeather(data);

        // Reset selected hour after
        // changing location or unit
        setSelectedHourIndex(null);
      } catch (error) {
        console.error(error);

        setError(
          "Unable to load weather data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [
    location.latitude,
    location.longitude,
    unit,
  ]);

  // Location selection
  const handleLocationSelect = (newLocation) => {
    setLocation(newLocation);
  };

  // Hour selection
  const handleHourChange = (hourIndex) => {
    setSelectedHourIndex(hourIndex);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#111315] text-white"
          : "bg-[#f7f7f3] text-[#171717]"
      }`}
    >
      {/* Header */}
      <Header />

      {/* Location Bar */}
      <LocationBar
        onLocationSelect={handleLocationSelect}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      {/* Location */}
      <Location
        location={location}
        weather={weather}
      />

      {/* Main Weather */}
      <MainWeather
        location={location}
        weather={weather}
        unit={unit}
      />

      {/* Hourly Navigation */}
      <HourlyNavigation
        weather={weather}
        onHourChange={handleHourChange}
      />

      {/* Hourly Forecast */}
      <HourlyForecast
        weather={weather}
        unit={unit}
        selectedHourIndex={selectedHourIndex}
      />

      {/* Weather Details */}
      <WeatherDetails
        weather={weather}
        unit={unit}
      />

      {/* Weather Map */}
      <WeatherMap
        location={location}
        weather={weather}
      />

      {/* Daily Forecast */}
      <DailyForecast
        weather={weather}
        unit={unit}
      />

      {/* Weather Overview */}
      <WeatherOverview
        weather={weather}
        unit={unit}
      />

      {/* Weather Trends */}
      <WeatherTrend
        weather={weather}
        unit={unit}
      />

      {/* Climate Information */}
      <ClimateInfo
        location={location}
        weather={weather}
      />

      {/* Daily Summary */}
      <DailySummary
        weather={weather}
        unit={unit}
      />

      {/* Loading */}
      {loading && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-50
            rounded-full
            border
            border-black/10
            bg-white
            px-4
            py-2
            text-xs
            text-[#171717]
            shadow-lg
          "
        >
          Loading weather...
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-50
            max-w-[300px]
            rounded-2xl
            border
            border-black/10
            bg-white
            px-4
            py-3
            text-xs
            text-[#171717]
            shadow-lg
          "
        >
          {error}
        </div>
      )}
    </div>
  );
}

export default App;