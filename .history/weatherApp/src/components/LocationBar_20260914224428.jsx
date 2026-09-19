import {
  Search,
  Navigation,
  Moon,
  Sun,
  X,
  MapPin,
} from "lucide-react";

import { useState } from "react";
import { searchLocation } from "../services/Api";

function LocationBar({
  onLocationSelect,
  darkMode,
  setDarkMode,
  unit,
  setUnit,
}) {
  const [location, setLocation] = useState("");

  const [results, setResults] = useState([]);

  const [searching, setSearching] = useState(false);

  const [locationLoading, setLocationLoading] =
    useState(false);

  const [error, setError] = useState("");

  // ---------------------------------------------
  // SEARCH LOCATION
  // ---------------------------------------------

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

      setResults(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Location search error:", error);

      setResults([]);

      setError("Unable to search location");
    } finally {
      setSearching(false);
    }
  };

  // ---------------------------------------------
  // SELECT LOCATION
  // ---------------------------------------------

  const handleSelectLocation = (place) => {
    const newLocation = {
      latitude: place.latitude,
      longitude: place.longitude,
      name: place.name,
      country: place.country || "",
      admin1: place.admin1 || "",
      timezone: place.timezone || "auto",
    };

    onLocationSelect(newLocation);

    setLocation(place.name || "");

    setResults([]);

    setError("");
  };

  // ---------------------------------------------
  // CURRENT LOCATION
  // ---------------------------------------------

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by your browser."
      );

      return;
    }

    setLocationLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude =
          position.coords.latitude;

        const longitude =
          position.coords.longitude;

        onLocationSelect({
          latitude,
          longitude,
          name: "Current Location",
          country: "",
          admin1: "",
          timezone: "auto",
        });

        setLocation("Current Location");

        setLocationLoading(false);
      },

      (error) => {
        console.error(
          "Location error:",
          error
        );

        setError(
          "Unable to access your location."
        );

        setLocationLoading(false);
      }
    );
  };

  // ---------------------------------------------
  // CLEAR SEARCH
  // ---------------------------------------------

  const clearSearch = () => {
    setLocation("");
    setResults([]);
    setError("");
  };

  // ---------------------------------------------
  // UI
  // ---------------------------------------------

  return (
    <section
      className={`w-full border-b transition-colors ${
        darkMode
          ? "border-white/10 bg-[#111315]"
          : "border-black/5 bg-[#f7f7f3]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">

        {/* -----------------------------------------
            SEARCH
        ----------------------------------------- */}

        <div className="relative w-full lg:max-w-[520px]">

          <form
            onSubmit={handleSearch}
            className={`flex h-12 items-center rounded-2xl border px-4 transition ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-white"
            }`}
          >
            <Search
              size={17}
              strokeWidth={1.7}
              className={
                darkMode
                  ? "text-white/35"
                  : "text-black/35"
              }
            />

            <input
              type="text"
              value={location}
              onChange={(event) => {
                setLocation(event.target.value);

                if (!event.target.value.trim()) {
                  setResults([]);
                  setError("");
                }
              }}
              placeholder="Search city or location..."
              className={`w-full bg-transparent px-3 text-sm outline-none ${
                darkMode
                  ? "text-white placeholder:text-white/25"
                  : "text-[#171717] placeholder:text-black/30"
              }`}
            />

            {location && (
              <button
                type="button"
                onClick={clearSearch}
                className="flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-black/5"
                aria-label="Clear search"
              >
                <X
                  size={15}
                  strokeWidth={1.7}
                />
              </button>
            )}

            <button
              type="submit"
              disabled={searching}
              className="rounded-xl bg-[#171717] px-4 py-2 text-xs font-medium text-white transition hover:bg-black/80 disabled:opacity-50"
            >
              {searching ? "Searching..." : "Search"}
            </button>
          </form>

          {/* ---------------------------------------
              SEARCH RESULTS
          --------------------------------------- */}

          {results.length > 0 && (
            <div
              className={`absolute left-0 right-0 top-[58px] z-[100] overflow-hidden rounded-2xl border shadow-xl ${
                darkMode
                  ? "border-white/10 bg-[#1a1d1f]"
                  : "border-black/10 bg-white"
              }`}
            >
              {results.map((place, index) => (
                <button
                  key={`${place.id || place.name}-${index}`}
                  type="button"
                  onClick={() =>
                    handleSelectLocation(place)
                  }
                  className={`flex w-full items-start gap-3 border-b px-4 py-3 text-left transition last:border-b-0 ${
                    darkMode
                      ? "border-white/5 hover:bg-white/5"
                      : "border-black/5 hover:bg-[#f7f7f3]"
                  }`}
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white">
                    <MapPin
                      size={14}
                      strokeWidth={1.7}
                    />
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-medium ${
                        darkMode
                          ? "text-white"
                          : "text-[#171717]"
                      }`}
                    >
                      {place.name || "Unknown"}
                    </p>

                    <p
                      className={`mt-0.5 truncate text-xs ${
                        darkMode
                          ? "text-white/35"
                          : "text-black/40"
                      }`}
                    >
                      {place.admin1
                        ? `${place.admin1}, `
                        : ""}
                      {place.country || ""}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No Results */}

          {!searching &&
            location.trim() &&
            results.length === 0 &&
            !error && (
              <div
                className={`absolute left-0 right-0 top-[58px] z-[100] rounded-2xl border px-4 py-4 shadow-lg ${
                  darkMode
                    ? "border-white/10 bg-[#1a1d1f] text-white/40"
                    : "border-black/10 bg-white text-black/40"
                }`}
              >
                <p className="text-xs">
                  No locations found.
                </p>
              </div>
            )}

          {/* Error */}

          {error && (
            <div className="absolute left-0 right-0 top-[58px] z-[100] rounded-2xl border border-black/10 bg-white px-4 py-4 shadow-lg">
              <p className="text-xs text-red-500">
                {error}
              </p>
            </div>
          )}
        </div>

        {/* -----------------------------------------
            ACTIONS
        ----------------------------------------- */}

        <div className="flex items-center gap-2">

          {/* Current Location */}

          <button
            type="button"
            onClick={handleCurrentLocation}
            disabled={locationLoading}
            className={`flex h-10 items-center gap-2 rounded-full border px-4 text-xs transition ${
              darkMode
                ? "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
                : "border-black/10 bg-white text-black/55 hover:border-black/20"
            } disabled:opacity-50`}
          >
            <Navigation
              size={15}
              strokeWidth={1.7}
            />

            <span className="hidden sm:inline">
              {locationLoading
                ? "Locating..."
                : "Current Location"}
            </span>
          </button>

          {/* Temperature Unit */}

          <div
            className={`flex h-10 items-center rounded-full border p-1 ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setUnit("C")}
              className={`h-8 rounded-full px-3 text-[10px] font-medium transition ${
                unit === "C"
                  ? "bg-[#171717] text-white"
                  : darkMode
                    ? "text-white/40"
                    : "text-black/40"
              }`}
            >
              °C
            </button>

            <button
              type="button"
              onClick={() => setUnit("F")}
              className={`h-8 rounded-full px-3 text-[10px] font-medium transition ${
                unit === "F"
                  ? "bg-[#171717] text-white"
                  : darkMode
                    ? "text-white/40"
                    : "text-black/40"
              }`}
            >
              °F
            </button>
          </div>

          {/* Theme */}

          <button
            type="button"
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              darkMode
                ? "border-white/10 bg-white/5 text-white/60"
                : "border-black/10 bg-white text-black/50"
            }`}
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun
                size={16}
                strokeWidth={1.7}
              />
            ) : (
              <Moon
                size={16}
                strokeWidth={1.7}
              />
            )}
          </button>

        </div>
      </div>
    </section>
  );
}

export default LocationBar;