import {
  Search,
  Navigation,
  Moon,
  Sun,
  X,
  MapPin,
  Loader2,
  ChevronRight,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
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

  const searchTimer = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(searchTimer.current);
    };
  }, []);

  const handleInput = (value) => {
    setLocation(value);
    setError("");

    clearTimeout(searchTimer.current);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    searchTimer.current = setTimeout(async () => {
      try {
        setSearching(true);

        const data = await searchLocation(value);

        setResults(
          Array.isArray(data)
            ? data.slice(0, 5)
            : []
        );
      } catch (err) {
        console.error(
          "Location search error:",
          err
        );

        setResults([]);
        setError("Unable to search location.");
      } finally {
        setSearching(false);
      }
    }, 350);
  };

  const handleSearch = async (event) => {
    event.preventDefault();

    const query = location.trim();

    if (!query) return;

    try {
      setSearching(true);
      setError("");

      const data = await searchLocation(query);

      setResults(
        Array.isArray(data)
          ? data.slice(0, 5)
          : []
      );
    } catch (err) {
      console.error(
        "Location search error:",
        err
      );

      setError("Unable to search location.");
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectLocation = (place) => {
    onLocationSelect({
      latitude: place.latitude,
      longitude: place.longitude,
      name: place.name,
      country: place.country || "",
      admin1: place.admin1 || "",
      timezone: place.timezone || "auto",
    });

    setLocation(place.name || "");
    setResults([]);
    setError("");
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by your browser."
      );
      return;
    }

    setLocationLoading(true);
    setError("");
    setResults([]);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const {
          latitude,
          longitude,
        } = position.coords;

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
      (err) => {
        console.error(
          "Location error:",
          err
        );

        let message =
          "Unable to access your location.";

        if (err.code === 1) {
          message =
            "Location permission was denied.";
        }

        if (err.code === 2) {
          message =
            "Your location could not be detected.";
        }

        if (err.code === 3) {
          message =
            "Location request timed out.";
        }

        setError(message);
        setLocationLoading(false);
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

  const isDark = darkMode;

  return (
    <section
      className={`
        sticky
        top-[68px]
        z-[90]
        w-full
        border-b
        backdrop-blur-2xl
        transition-all
        duration-300
        ${
          isDark
            ? "border-white/[0.06] bg-[#0d0f10]/90"
            : "border-black/[0.05] bg-[#f7f7f3]/90"
        }
      `}
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[1440px]
          items-center
          gap-2
          px-3
          py-2.5
          sm:px-6
          lg:px-8
        "
      >
        {/* Search */}

        <div className="relative min-w-0 flex-1 lg:max-w-[540px]">
          <form
            onSubmit={handleSearch}
            className={`
              group
              flex
              h-11
              items-center
              rounded-2xl
              border
              px-3
              transition-all
              duration-200
              ${
                isDark
                  ? "border-white/10 bg-white/[0.055] focus-within:border-white/20 focus-within:bg-white/[0.07]"
                  : "border-black/[0.08] bg-white focus-within:border-black/15 focus-within:shadow-sm"
              }
            `}
          >
            <div
              className={`
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-xl
                ${
                  isDark
                    ? "bg-white/[0.07] text-white/50"
                    : "bg-[#f2f2ed] text-black/45"
                }
              `}
            >
              {searching ? (
                <Loader2
                  size={14}
                  className="animate-spin"
                />
              ) : (
                <Search size={14} />
              )}
            </div>

            <input
              type="text"
              value={location}
              onChange={(event) =>
                handleInput(
                  event.target.value
                )
              }
              placeholder="Search city..."
              className={`
                min-w-0
                flex-1
                bg-transparent
                px-2.5
                text-xs
                outline-none
                sm:text-sm
                ${
                  isDark
                    ? "text-white placeholder:text-white/25"
                    : "text-[#171717] placeholder:text-black/30"
                }
              `}
            />

            {location && (
              <button
                type="button"
                onClick={clearSearch}
                className={`
                  mr-1
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  transition
                  ${
                    isDark
                      ? "text-white/35 hover:bg-white/10 hover:text-white"
                      : "text-black/35 hover:bg-black/5 hover:text-black"
                  }
                `}
              >
                <X size={13} />
              </button>
            )}

            <button
              type="submit"
              disabled={searching}
              className="
                hidden
                rounded-xl
                bg-gradient-to-r
                from-[#171717]
                to-[#303030]
                px-3
                py-2
                text-[10px]
                font-semibold
                text-white
                shadow-sm
                transition
                hover:-translate-y-0.5
                hover:shadow-md
                disabled:opacity-50
                sm:block
              "
            >
              Search
            </button>
          </form>

          {/* Results */}

          {results.length > 0 && (
            <div
              className={`
                absolute
                left-0
                right-0
                top-[49px]
                z-[200]
                overflow-hidden
                rounded-2xl
                border
                p-1.5
                shadow-2xl
                ${
                  isDark
                    ? "border-white/10 bg-[#17191b]"
                    : "border-black/[0.07] bg-white"
                }
              `}
            >
              <div
                className={`
                  px-2.5
                  py-2
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.14em]
                  ${
                    isDark
                      ? "text-white/25"
                      : "text-black/25"
                  }
                `}
              >
                Locations
              </div>

              {results.map(
                (place, index) => (
                  <button
                    key={`${place.id || place.name}-${index}`}
                    type="button"
                    onClick={() =>
                      handleSelectLocation(
                        place
                      )
                    }
                    className={`
                      flex
                      w-full
                      items-center
                      gap-2.5
                      rounded-xl
                      px-2.5
                      py-2.5
                      text-left
                      transition
                      ${
                        isDark
                          ? "hover:bg-white/[0.06]"
                          : "hover:bg-[#f6f6f1]"
                      }
                    `}
                  >
                    <div
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-gradient-to-br
                        from-[#171717]
                        to-[#454545]
                        text-white
                        shadow-sm
                      "
                    >
                      <MapPin size={13} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`
                          truncate
                          text-xs
                          font-semibold
                          ${
                            isDark
                              ? "text-white"
                              : "text-[#171717]"
                          }
                        `}
                      >
                        {place.name ||
                          "Unknown"}
                      </p>

                      <p
                        className={`
                          mt-0.5
                          truncate
                          text-[10px]
                          ${
                            isDark
                              ? "text-white/35"
                              : "text-black/40"
                          }
                        `}
                      >
                        {[
                          place.admin1,
                          place.country,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </div>

                    <ChevronRight
                      size={14}
                      className={
                        isDark
                          ? "text-white/25"
                          : "text-black/25"
                      }
                    />
                  </button>
                )
              )}
            </div>
          )}

          {/* Error */}

          {error && (
            <div
              className={`
                absolute
                left-0
                right-0
                top-[49px]
                z-[200]
                rounded-2xl
                border
                px-3
                py-3
                shadow-xl
                ${
                  isDark
                    ? "border-red-400/10 bg-[#191b1d]"
                    : "border-red-500/10 bg-white"
                }
              `}
            >
              <p className="text-[11px] text-red-500">
                {error}
              </p>
            </div>
          )}
        </div>

        {/* Current Location */}

        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={locationLoading}
          className={`
            group
            flex
            h-11
            shrink-0
            items-center
            justify-center
            gap-2
            rounded-2xl
            border
            px-3
            transition-all
            duration-200
            hover:-translate-y-0.5
            ${
              isDark
                ? "border-white/10 bg-white/[0.055] text-white/65 hover:border-white/20 hover:bg-white/[0.08]"
                : "border-black/[0.08] bg-white text-black/55 hover:border-black/15 hover:shadow-sm"
            }
          `}
          aria-label="Use current location"
        >
          {locationLoading ? (
            <Loader2
              size={15}
              className="animate-spin"
            />
          ) : (
            <Navigation
              size={15}
              className="transition group-hover:text-blue-500"
            />
          )}

          <span className="hidden text-[10px] font-medium sm:block">
            {locationLoading
              ? "Locating"
              : "Current"}
          </span>
        </button>

        {/* Unit */}

        <div
          className={`
            flex
            h-11
            shrink-0
            items-center
            rounded-2xl
            border
            p-1
            ${
              isDark
                ? "border-white/10 bg-white/[0.055]"
                : "border-black/[0.08] bg-white"
            }
          `}
        >
          <button
            type="button"
            onClick={() => setUnit("C")}
            className={`
              h-9
              min-w-[34px]
              rounded-xl
              text-[10px]
              font-semibold
              transition
              ${
                unit === "C"
                  ? isDark
                    ? "bg-white text-black shadow-sm"
                    : "bg-[#171717] text-white shadow-sm"
                  : isDark
                    ? "text-white/35 hover:text-white"
                    : "text-black/35 hover:text-black"
              }
            `}
          >
            °C
          </button>

          <button
            type="button"
            onClick={() => setUnit("F")}
            className={`
              h-9
              min-w-[34px]
              rounded-xl
              text-[10px]
              font-semibold
              transition
              ${
                unit === "F"
                  ? isDark
                    ? "bg-white text-black shadow-sm"
                    : "bg-[#171717] text-white shadow-sm"
                  : isDark
                    ? "text-white/35 hover:text-white"
                    : "text-black/35 hover:text-black"
              }
            `}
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
          className={`
            group
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-2xl
            border
            transition-all
            duration-300
            hover:-translate-y-0.5
            ${
              isDark
                ? "border-white/10 bg-white/[0.055] text-white/65 hover:bg-white/[0.09]"
                : "border-black/[0.08] bg-white text-black/50 hover:shadow-sm"
            }
          `}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun
              size={16}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          ) : (
            <Moon
              size={16}
              className="transition-transform duration-300 group-hover:-rotate-12"
            />
          )}
        </button>
      </div>
    </section>
  );
}

export default LocationBar;