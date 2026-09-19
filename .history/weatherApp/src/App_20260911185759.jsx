import Header from "./components/Header";
import LocationToolbar from "./components/LocationToolbar";
import Location from "./components/Location";
import MainWeather from "./components/MainWeather";
import HourlyNavigation from "./components/HourlyNavigation";
import HourlyForecast from "./components/HourlyForecast";

function App() {
  return (
    <div className="min-h-screen bg-[#f7f7f3] text-[#171717]">

      <Header />

      <LocationToolbar />

      <Location />

      <MainWeather />

      <HourlyNavigation />

      <HourlyForecast />

    </div>
  );
}

export default App;