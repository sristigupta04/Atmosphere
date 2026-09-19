import {
  Menu,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";

import { useState } from "react";

const navigationItems = [
  "Discover",
  "Weather",
  "Maps",
  "Hourly",
  "Monthly",
  "Air Quality",
  "Alerts",
  "History",
];

function Header() {
  const [search, setSearch] = useState("");

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) {
      return;
    }

    console.log("Searching for:", search);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#f7f7f3]/95 backdrop-blur">

      {/* Main Header */}
      <div className="mx-auto flex h-[70px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left Side */}
        <div className="flex items-center gap-3">

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white transition hover:border-black/20 lg:hidden"
            aria-label={
              mobileMenuOpen
                ? "Close menu"
                : "Open menu"
            }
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
          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-white">
              <Sparkles
                size={17}
                strokeWidth={1.7}
              />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-tight text-[#171717]">
                Weather
              </p>

              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-black/30">
                Forecast
              </p>
            </div>

          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">

          {navigationItems.map((item) => (
            <button
              key={item}
              type="button"
              className={`rounded-full px-3 py-2 text-[11px] transition ${
                item === "Weather"
                  ? "bg-[#171717] text-white"
                  : "text-black/45 hover:bg-white hover:text-black"
              }`}
            >
              {item}
            </button>
          ))}

        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-2">

          {/* Search */}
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
              className="w-24 bg-transparent px-2 py-2 text-xs outline-none placeholder:text-black/30"
            />
          </form>

          {/* Personalize */}
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-full border border-black/10 bg-white px-3 text-xs text-black/55 transition hover:border-black/20 md:flex"
          >
            <Sparkles
              size={15}
              strokeWidth={1.7}
            />

            <span>Personalize</span>
          </button>

          {/* Settings */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black/50 transition hover:border-black/20"
            aria-label="Settings"
          >
            <Settings
              size={17}
              strokeWidth={1.7}
            />
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-black/5 bg-white lg:hidden">

          <div className="mx-auto grid max-w-[1440px] gap-1 px-4 py-4 sm:px-6">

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
                placeholder="Search location..."
                className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-black/30"
              />
            </form>

            {/* Navigation */}
            {navigationItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setMobileMenuOpen(false)
                }
                className={`rounded-xl px-4 py-3 text-left text-sm transition ${
                  item === "Weather"
                    ? "bg-[#171717] text-white"
                    : "text-black/55 hover:bg-[#f7f7f3]"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>
      )}

    </header>
  );
}

export default Header;