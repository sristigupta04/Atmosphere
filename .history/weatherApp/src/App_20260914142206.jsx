import { useEffect } from "react";
import { getWeather } from "./services/weatherApi";

function App() {
  useEffect(() => {
    async function testWeather() {
      try {
        const data = await getWeather(
          25.5941,
          85.1376
        );

        console.log("WEATHER DATA:", data);
      } catch (error) {
        console.error(error);
      }
    }

    testWeather();
  }, []);

  return (
    <div>
      Weather App
    </div>
  );
}

export default App;