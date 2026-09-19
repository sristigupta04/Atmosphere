import {Search , MapPin, Moon , Sun, Navigation, } from "lucide-react";


import { useState } from "react";


function LocationBar() {
    const [location , setlocation] = useState("");
    const [Dark, setdark] = useState(false);
    const [ unit , setunit] = useState("C");

    const handle =(event) =>{
        event.preventDefault();
    const value = event.target.value;
    if(!value){return;}
    setlocation(value);
    }


    const currentLocation = () => {
        if(!navigator.geolocation){
            alert("Geolocation is not supported by your browser");
            return;
        }
        navigator.geolocation.getCurrentPosition((position) => {
            console.log(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
            console.error(error);
            alert("Unable to retrieve your location");
        }
    )
}
const toggle = () =>{
    setdark((previous) => !previous);
}
const toggleUnit = () =>{
    setunit((previous) => previous === "C" ? "F" : "C");
}
return (
    <section
      className={`w-full border-b transition-all duration-300 ${
        darkMode
          ? "border-white/10 bg-[#111315] text-white"
          : "border-black/10 bg-[#f7f7f3] text-[#171717]"
      }`}
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">

        {/* Location Search */}
        <form
          onSubmit={handleSearch}
          className={`flex h-11 min-w-0 flex-1 items-center rounded-full border px-4 transition-all duration-200 ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-black/10 bg-white"
          }`}
        >
          <Search
            size={19}
            strokeWidth={2}
            className={`mr-3 shrink-0 ${
              darkMode ? "text-white/50" : "text-black/40"
            }`}
          />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Search location..."
            className={`w-full bg-transparent text-sm outline-none placeholder:transition-colors ${
              darkMode
                ? "text-white placeholder:text-white/40"
                : "text-black placeholder:text-black/40"
            }`}
          />

          {location && (
            <button
              type="button"
              onClick={() => setLocation("")}
              className={`ml-2 text-xs ${
                darkMode
                  ? "text-white/40 hover:text-white"
                  : "text-black/40 hover:text-black"
              }`}
            >
              Clear
            </button>
          )}
        </form>

        {/* Current Location */}
        <button
          type="button"
          onClick={handleCurrentLocation}
          title="Use current location"
          className={`flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-200 ${
            darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10"
              : "border-black/10 bg-white hover:bg-black/5"
          }`}
        >
          <Navigation size={17} strokeWidth={2} />

          <span className="hidden sm:inline">
            Current location
          </span>
        </button>

        {/* Theme */}
        <button
          type="button"
          onClick={toggleTheme}
          title="Toggle theme"
          aria-label="Toggle theme"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
            darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10"
              : "border-black/10 bg-white hover:bg-black/5"
          }`}
        >
          {darkMode ? (
            <Sun size={18} strokeWidth={2} />
          ) : (
            <Moon size={18} strokeWidth={2} />
          )}
        </button>

        {/* Temperature Unit */}
        <button
          type="button"
          onClick={toggleUnit}
          title="Change temperature unit"
          className={`flex h-11 shrink-0 items-center rounded-full border px-3 text-sm font-semibold transition-all duration-200 ${
            darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10"
              : "border-black/10 bg-white hover:bg-black/5"
          }`}
        >
          <span className={unit === "C" ? "opacity-100" : "opacity-40"}>
            °C
          </span>

          <span className="mx-1 opacity-30">/</span>

          <span className={unit === "F" ? "opacity-100" : "opacity-40"}>
            °F
          </span>
        </button>

      </div>
    </section>
  );
}

export default LocationToolbar;