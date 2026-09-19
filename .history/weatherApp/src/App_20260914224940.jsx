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

// API
import { getWeather } from "./services/Api";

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
  // WEATHER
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
  // LOADING
  // --------------------------------------------------

  const [loading, setLoading] = useState(true);

  // --------------------------------------------------
  // ERROR
  // --------------------------------------------------

  const [error, setError] = useState("");

  // --------------------------------------------------
  // SELECTED HOURLY INDEX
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
          unit === "C"
            ? "celsius"
            : "fahrenheit"
        );

        setWeather(data);

        // Reset hourly selection
        setSelectedHourIndex(null);
      } catch (error) {
        console.error(
          "Weather loading error:",
          error
        );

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

  const handleLocationSelect = (
    newLocation
  ) => {
    setLocation(newLocation);
  };

  // --------------------------------------------------
  // HOURLY SELECT
  // --------------------------------------------------

  const handleHourChange = (
    hourIndex
  ) => {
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

      {/* =================================================
          HEADER
      ================================================= */}

      <Header />

      {/* =================================================
          LOCATION BAR
      ================================================= */}

      <LocationBar
        onLocationSelect={
          handleLocationSelect
        }
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unit={unit}
        setUnit={setUnit}
      />

      {/* =================================================
          LOCATION
      ================================================= */}

      <div id="location">
        <Location
          location={location}
          weather={weather}
        />
      </div>

      {/* =================================================
          MAIN WEATHER
      ================================================= */}

      <div id="main-weather">
        <MainWeather
          location={location}
          weather={weather}
          unit={unit}
        />
      </div>

      {/* =================================================
          HOURLY
      ================================================= */}

      <div id="hourly">

        <HourlyNavigation
          weather={weather}
          onHourChange={
            handleHourChange
          }
        />

        <HourlyForecast
          weather={weather}
          unit={unit}
          selectedHourIndex={
            selectedHourIndex
          }
        />

      </div>

      {/* =================================================
          WEATHER DETAILS
      ================================================= */}

      <div id="weather-details">
        <WeatherDetails
          weather={weather}
          unit={unit}
        />
      </div>

      {/* =================================================
          WEATHER MAP
      ================================================= */}

      <div id="weather-map">
        <WeatherMap
          location={location}
          weather={weather}
        />
      </div>

      {/* =================================================
          DAILY FORECAST
      ================================================= */}

      <div id="daily-forecast">
        <DailyForecast
          weather={weather}
          unit={unit}
        />
      </div>

      {/* =================================================
          WEATHER OVERVIEW
      ================================================= */}

      <WeatherOverview
        weather={weather}
        unit={unit}
      />

      {/* =================================================
          WEATHER TRENDS
      ================================================= */}

      <div id="weather-trends">
        <WeatherTrend
          weather={weather}
          unit={unit}
        />
      </div>

      {/* =================================================
          CLIMATE INFORMATION
      ================================================= */}

      <ClimateInfo
        location={location}
        weather={weather}
      />

      {/* =================================================
          DAILY SUMMARY
      ================================================= */}

      <div id="daily-summary">
        <DailySummary
          weather={weather}
          unit={unit}
        />
      </div>

      {/* =================================================
          LOADING
      ================================================= */}

      {loading && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-[300]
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

      {/* =================================================
          ERROR
      ================================================= */}

      {error && !loading && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-[300]
            max-w-[320px]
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