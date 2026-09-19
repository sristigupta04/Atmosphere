import {
  Menu,
  Search,
  Settings,
  Sparkles,
  X,
  Sun,
  Moon,
} from "lucide-react";

import { useState } from "react";

const navigationItems = [
  {
    label: "Discover",
    id: "location",
  },
  {
    label: "Weather",
    id: "main-weather",
  },
  {
    label: "Maps",
    id: "weather-map",
  },
  {
    label: "Hourly",
    id: "hourly",
  },
  {
    label: "Monthly",
    id: "daily-forecast",
  },
  {
    label: "Air Quality",
    id: "weather-details",
  },
  {
    label: "Alerts",
    id: "daily-summary",
  },
  {
    label: "History",
    id: "weather-trends",
  },
];

function Header() {
  const [search, setSearch] = useState("");

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [settingsOpen, setSettingsOpen] =
    useState(false);

  const [personalizeOpen, setPersonalizeOpen] =
    useState(false);

  // ---------------------------------------------
  // NAVIGATION
  // ---------------------------------------------

  const handleNavigation = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMobileMenuOpen(false);
  };

  // ---------------------------------------------
  // SEARCH
  // ---------------------------------------------

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) {
      return;
    }

    console.log("Search:", search);

    // Scroll to the main weather section
    handleNavigation("main-weather");
  };

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-black/5 bg-[#f7f7f3]/95 backdrop-blur">

      {/* =================================================
          MAIN HEADER
      ================================================= */}

      <div className="mx-auto flex h-[70px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LEFT */}

        <div className="flex items-center gap-3">

          {/* Mobile Menu */}

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(
                !mobileMenuOpen
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white transition hover:border-black/20 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X
                size={18}
                strokeWidth={1.8}
              />
            ) : (
              <Menu
                size={18}
                strokeWidth={1.8}
              />
            )}
          </button>

          {/* Logo */}

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-white">
              <Sparkles
                size={17}
                strokeWidth={1.7}
              />
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold tracking-tight text-[#171717]">
                Weather
              </p>

              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-black/30">
                Forecast
              </p>
            </div>
          </button>
        </div>

        {/* =================================================
            DESKTOP NAV
        ================================================= */}

        <nav className="hidden items-center gap-1 lg:flex">

          {navigationItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                handleNavigation(item.id)
              }
              className={`rounded-full px-3 py-2 text-[11px] transition ${
                item.label === "Weather"
                  ? "bg-[#171717] text-white"
                  : "text-black/45 hover:bg-white hover:text-black"
              }`}
            >
              {item.label}
            </button>
          ))}

        </nav>

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div className="relative flex items-center gap-2">

          {/* SEARCH */}

          <form
            onSubmit={handleSearch}
            className="hidden items-center rounded-full border border-black/10 bg-white px-3 sm:flex"
          >
            <Search
              size={15}
              strokeWidth={1.7}
              className="text-black/30"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search"
              className="w-20 bg-transparent px-2 py-2 text-xs outline-none placeholder:text-black/30 md:w-24"
            />
          </form>

          {/* PERSONALIZE */}

          <button
            type="button"
            onClick={() =>
              setPersonalizeOpen(
                !personalizeOpen
              )
            }
            className="hidden h-10 items-center gap-2 rounded-full border border-black/10 bg-white px-3 text-xs text-black/55 transition hover:border-black/20 md:flex"
          >
            <Sparkles
              size={15}
              strokeWidth={1.7}
            />

            <span>Personalize</span>
          </button>

          {/* PERSONALIZE DROPDOWN */}

          {personalizeOpen && (
            <div className="absolute right-12 top-12 z-[200] w-56 rounded-2xl border border-black/10 bg-white p-4 shadow-xl">

              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/30">
                Personalize
              </p>

              <p className="mt-2 text-xs leading-5 text-black/45">
                Weather preferences can be
                customized from the toolbar.
              </p>

              <button
                type="button"
                onClick={() => {
                  setPersonalizeOpen(false);
                  handleNavigation(
                    "location"
                  );
                }}
                className="mt-3 w-full rounded-xl bg-[#171717] px-3 py-2 text-xs text-white"
              >
                Open Preferences
              </button>
            </div>
          )}

          {/* SETTINGS */}

          <button
            type="button"
            onClick={() =>
              setSettingsOpen(
                !settingsOpen
              )
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              settingsOpen
                ? "border-black/20 bg-[#171717] text-white"
                : "border-black/10 bg-white text-black/50 hover:border-black/20"
            }`}
            aria-label="Settings"
          >
            <Settings
              size={17}
              strokeWidth={1.7}
            />
          </button>

          {/* SETTINGS PANEL */}

          {settingsOpen && (
            <div className="absolute right-0 top-12 z-[200] w-64 rounded-2xl border border-black/10 bg-white p-5 shadow-xl">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-[#171717]">
                    Settings
                  </p>

                  <p className="mt-1 text-[10px] text-black/35">
                    Weather app preferences
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSettingsOpen(false)
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/5"
                >
                  <X
                    size={14}
                    strokeWidth={1.7}
                  />
                </button>

              </div>

              <div className="mt-5 space-y-2">

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      "location"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-[#f7f7f3] px-3 py-3 text-left text-xs text-black/60"
                >
                  <span>
                    Location preferences
                  </span>

                  <span>→</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      "weather-details"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-[#f7f7f3] px-3 py-3 text-left text-xs text-black/60"
                >
                  <span>
                    Weather details
                  </span>

                  <span>→</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      "weather-map"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-[#f7f7f3] px-3 py-3 text-left text-xs text-black/60"
                >
                  <span>
                    Open weather map
                  </span>

                  <span>→</span>
                </button>

              </div>

            </div>
          )}

        </div>
      </div>

      {/* =================================================
          MOBILE MENU
      ================================================= */}

      {mobileMenuOpen && (
        <div className="border-t border-black/5 bg-white lg:hidden">

          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">

            {/* Mobile Search */}

            <form
              onSubmit={handleSearch}
              className="mb-3 flex items-center rounded-2xl border border-black/10 bg-[#f7f7f3] px-3"
            >
              <Search
                size={15}
                strokeWidth={1.7}
                className="text-black/30"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search..."
                className="w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
            </form>

            {/* Mobile Navigation */}

            <div className="grid gap-1">

              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      item.id
                    )
                  }
                  className="rounded-xl px-4 py-3 text-left text-sm text-black/55 transition hover:bg-[#f7f7f3]"
                >
                  {item.label}
                </button>
              ))}

            </div>

          </div>
        </div>
      )}

    </header>
  );
}

export default Header;