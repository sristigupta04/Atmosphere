import { useEffect, useState } from "react";

// Components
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

// API
import { getWeather } from "./services/weatherApi";

function App() {
  // --------------------------------------------------
  // LOCATION
  // --------------------------------------------------

  const [location, setLocation] = useState({
    latitude: 25.5941,
    longitude: 85.1376,
    name: "Patna",
    country: "India",
    admin1: "Bihar",
    timezone: "Asia/Kolkata",
  });

  // --------------------------------------------------
  // WEATHER DATA
  // --------------------------------------------------

  const [weather, setWeather] = useState(null);

  // --------------------------------------------------
  // TEMPERATURE UNIT
  // --------------------------------------------------

  const [unit, setUnit] = useState("C");

  // --------------------------------------------------
  // DARK MODE
  // --------------------------------------------------

  const [darkMode, setDarkMode] = useState(false);

  // --------------------------------------------------
  // LOADING / ERROR
  // --------------------------------------------------

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // --------------------------------------------------
  // HOURLY SELECTED HOUR
  // --------------------------------------------------

  const [selectedHourIndex, setSelectedHourIndex] =
    useState(null);

  // --------------------------------------------------
  // FETCH WEATHER
  // --------------------------------------------------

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

        // Reset hourly navigation whenever
        // location or temperature unit changes.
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

  // --------------------------------------------------
  // LOCATION SELECT
  // --------------------------------------------------

  const handleLocationSelect = (newLocation) => {
    setLocation(newLocation);
  };

  // --------------------------------------------------
  // HOURLY NAVIGATION
  // --------------------------------------------------

  const handleHourChange = (hourIndex) => {
    setSelectedHourIndex(hourIndex);
  };

  // --------------------------------------------------
  // APP
  // --------------------------------------------------

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#111315] text-white"
          : "bg-[#f7f7f3] text-[#171717]"
      }`}
    >

      {/* ==================================================
          HEADER
      ================================================== */}

      <Header />

      {/* ==================================================
          LOCATION TOOLBAR
      ================================================== */}

      <LocationToolbar
        onLocationSelect={handleLocationSelect}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      {/* ==================================================
          LOCATION
      ================================================== */}

      <Location
        location={location}
        weather={weather}
      />

      {/* ==================================================
          MAIN WEATHER
      ================================================== */}

      <MainWeather
        location={location}
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          HOURLY NAVIGATION
      ================================================== */}

      <HourlyNavigation
        weather={weather}
        onHourChange={handleHourChange}
      />

      {/* ==================================================
          HOURLY FORECAST
      ================================================== */}

      <HourlyForecast
        weather={weather}
        unit={unit}
        selectedHourIndex={selectedHourIndex}
      />

      {/* ==================================================
          WEATHER DETAILS
      ================================================== */}

      <WeatherDetails
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          WEATHER MAP
      ================================================== */}

      <WeatherMaps
        location={location}
        weather={weather}
      />

      {/* ==================================================
          DAILY FORECAST
      ================================================== */}

      <DailyForecast
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          WEATHER OVERVIEW
      ================================================== */}

      <WeatherOverview
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          WEATHER TRENDS
      ================================================== */}

      <WeatherTrends
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          CLIMATE INFORMATION
      ================================================== */}

      <ClimateInformation
        location={location}
        weather={weather}
      />

      {/* ==================================================
          DAILY SUMMARY
      ================================================== */}

      <DailySummary
        weather={weather}
        unit={unit}
      />

      {/* ==================================================
          LOADING MESSAGE
      ================================================== */}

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

      {/* ==================================================
          ERROR MESSAGE
      ================================================== */}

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