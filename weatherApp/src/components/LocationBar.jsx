import {
  Search,
  Navigation,
  Moon,
  Sun,
  X,
  MapPin,
} from "lucide-react";

import { useState } from "react";
import { searchLocation } from "../services/weatherApi";

function LocationToolbar({
  onLocationSelect,
  darkMode,
  setDarkMode,
  unit,
  setUnit,
}) {
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (event) => {
    event.preventDefault();

    const query = location.trim();

    if (!query) {
      setResults([]);
      return;
    }

    try {
      setSearching(true);
      setError("");

      const data = await searchLocation(query);

      setResults(data);

      if (data.length === 0) {
        setError("Location not found");
      }
    } catch (error) {
      console.error(error);
      setError("Unable to search location");
    } finally {
      setSearching(false);
    }
  };

  const handleSelectLocation = (place) => {
    setLocation(place.name);
    setResults([]);
    setError("");

    onLocationSelect({
      latitude: place.latitude,
      longitude: place.longitude,
      name: place.name,
      country: place.country,
      admin1: place.admin1,
      timezone: place.timezone,
    });
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLocationLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setLocationLoading(false);

        onLocationSelect({
          latitude,
          longitude,
          name: "Current Location",
          country: "",
          admin1: "",
          timezone: "auto",
        });
      },

      (error) => {
        console.error(error);

        setLocationLoading(false);

        if (error.code === error.PERMISSION_DENIED) {
          setError("Location permission was denied");
        } else {
          setError("Unable to get your location");
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const clearSearch = () => {
    setLocation("");
    setResults([]);
    setError("");
  };

  const toggleUnit = () => {
    setUnit((previous) => (previous === "C" ? "F" : "C"));
  };

  return (
    <section
      className={`relative z-50 w-full border-b transition-all duration-300 ${
        darkMode
          ? "border-white/10 bg-[#111315] text-white"
          : "border-black/10 bg-[#f7f7f3] text-[#171717]"
      }`}
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1440px] items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">

        {/* Search */}
        <div className="relative min-w-0 flex-1">

          <form
            onSubmit={handleSearch}
            className={`flex h-11 items-center rounded-full border px-4 ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-white"
            }`}
          >
            <Search
              size={18}
              className={`mr-3 shrink-0 ${
                darkMode ? "text-white/45" : "text-black/40"
              }`}
            />

            <input
              value={location}
              onChange={(event) => {
                setLocation(event.target.value);
                setError("");
              }}
              placeholder="Search location..."
              className={`w-full bg-transparent text-sm outline-none ${
                darkMode
                  ? "text-white placeholder:text-white/35"
                  : "text-black placeholder:text-black/40"
              }`}
            />

            {searching && (
              <div
                className={`mr-2 h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${
                  darkMode
                    ? "border-white/40"
                    : "border-black/30"
                }`}
              />
            )}

            {location && !searching && (
              <button
                type="button"
                onClick={clearSearch}
                className="text-black/30 transition hover:text-black"
              >
                <X size={16} />
              </button>
            )}
          </form>

          {/* Search Results */}
          {(results.length > 0 || error) && (
            <div
              className={`absolute left-0 right-0 top-14 overflow-hidden rounded-2xl border shadow-xl ${
                darkMode
                  ? "border-white/10 bg-[#191b1d]"
                  : "border-black/10 bg-white"
              }`}
            >
              {results.map((place) => (
                <button
                  key={`${place.id}-${place.latitude}-${place.longitude}`}
                  type="button"
                  onClick={() => handleSelectLocation(place)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                    darkMode
                      ? "hover:bg-white/5"
                      : "hover:bg-black/[0.03]"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      darkMode ? "bg-white/10" : "bg-[#f1f1ed]"
                    }`}
                  >
                    <MapPin size={16} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">

                    <p className="truncate text-sm font-medium">
                      {place.name}
                    </p>

                    <p
                      className={`mt-0.5 truncate text-[10px] ${
                        darkMode
                          ? "text-white/35"
                          : "text-black/35"
                      }`}
                    >
                      {place.admin1
                        ? `${place.admin1}, `
                        : ""}
                      {place.country}
                    </p>

                  </div>
                </button>
              ))}

              {error && (
                <p
                  className={`px-4 py-3 text-xs ${
                    darkMode
                      ? "text-white/45"
                      : "text-black/40"
                  }`}
                >
                  {error}
                </p>
              )}
            </div>
          )}

        </div>

        {/* Current Location */}
        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={locationLoading}
          className={`flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${
            darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10"
              : "border-black/10 bg-white hover:bg-black/5"
          } ${locationLoading ? "cursor-wait opacity-60" : ""}`}
        >
          <Navigation
            size={16}
            strokeWidth={1.8}
            className={locationLoading ? "animate-pulse" : ""}
          />

          <span className="hidden md:inline">
            {locationLoading
              ? "Locating..."
              : "Current location"}
          </span>
        </button>

        {/* Theme */}
        <button
          type="button"
          onClick={() => setDarkMode((value) => !value)}
          aria-label="Toggle theme"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
            darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10"
              : "border-black/10 bg-white hover:bg-black/5"
          }`}
        >
          {darkMode ? (
            <Sun size={18} strokeWidth={1.8} />
          ) : (
            <Moon size={18} strokeWidth={1.8} />
          )}
        </button>

        {/* Unit */}
        <button
          type="button"
          onClick={toggleUnit}
          className={`flex h-11 shrink-0 items-center rounded-full border px-3 text-sm font-semibold ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-black/10 bg-white"
          }`}
        >
          <span className={unit === "C" ? "" : "opacity-35"}>
            °C
          </span>

          <span className="mx-1 opacity-30">/</span>

          <span className={unit === "F" ? "" : "opacity-35"}>
            °F
          </span>
        </button>

      </div>
    </section>
  );
}

export default LocationToolbar;