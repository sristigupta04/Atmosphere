import { useEffect, useState } from "react";

import Header from "./components/Header";
import LocationToolbar from "./components/LocationToolbar";
import Location from "./components/Location";
import MainWeather from "./components/MainWeather";
import HourlyNavigation from "./components/HourlyNavigation";
import HourlyForecast from "./components/HourlyForecast";
import WeatherDetails from "./components/WeatherDetails";
import WeatherMaps from "./components/WeatherMaps";
import DailyForecast from "./components/DailyForecast";
import WeatherOverview from "./components/WeatherOverview";
import WeatherTrends from "./components/WeatherTrends";
import ClimateInformation from "./components/ClimateInformation";
import DailySummary from "./components/DailySummary";

import { getWeather } from "./services/weatherApi";

function App() {
  const [location, setLocation] = useState({
    latitude: 25.5941,
    longitude: 85.1376,
    name: "Patna",
    country: "India",
    admin1: "Bihar",
    timezone: "Asia/Kolkata",
  });

  const [weather, setWeather] = useState(null);

  const [unit, setUnit] = useState("C");

  const [darkMode, setDarkMode] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  /*
   * Fetch weather whenever location or unit changes
   */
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
      } catch (error) {
        console.error(error);
        setError("Unable to load weather data");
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

  const handleLocationSelect = (newLocation) => {
    setLocation(newLocation);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#111315] text-white"
          : "bg-[#f7f7f3] text-[#171717]"
      }`}
    >
      <Header />

      <LocationToolbar
        onLocationSelect={handleLocationSelect}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      <Location
        location={location}
        weather={weather}
      />

      <MainWeather
        location={location}
        weather={weather}
        unit={unit}
      />

      <HourlyNavigation />

      <HourlyForecast
        weather={weather}
        unit={unit}
      />

      <WeatherDetails
        weather={weather}
        unit={unit}
      />

      <WeatherMaps
        location={location}
        weather={weather}
      />

      <DailyForecast
        weather={weather}
        unit={unit}
      />

      <WeatherOverview
        weather={weather}
        unit={unit}
      />

      <WeatherTrends
        weather={weather}
        unit={unit}
      />

      <ClimateInformation
        location={location}
      />

      <DailySummary
        weather={weather}
        unit={unit}
      />

      {/* Loading */}
      {loading && (
        <div className="fixed bottom-5 right-5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs shadow-lg">
          Loading weather...
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="fixed bottom-5 right-5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs shadow-lg">
          {error}
        </div>
      )}
    </div>
  );
}

export default App;