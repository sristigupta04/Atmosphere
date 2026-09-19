import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from "@mui/material/CircularProgress";
import './SearchBox.css';
import { useState } from 'react';


export default function Searchbox({updateinfo ,darkMode,setDarkMode,updateForecast
}) {
  const [city, setCity] = useState("");
  const [error, seterror] = useState("");
    const [load,setload] = useState(false);
  const url = "https://api.openweathermap.org/data/2.5/weather";
  const api_key = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    try{
    let response = await fetch(`${url}?q=${city}&appid=${api_key}&units=metric`);
  
    let jsonresponse = await response.json();
    console.log(jsonresponse);
    if(jsonresponse.cod != 200)
      throw new Error("city not found")
    
let result = {
  city:city,
  temp:jsonresponse.main.temp,
   tempMin:jsonresponse.main.temp_min,
    tempMax:jsonresponse.main.temp_max,
     humidity:jsonresponse.main.humidity,
      feelsLike:jsonresponse.main.feels_Like,
      weather:jsonresponse.weather[0].description,
      wind:jsonresponse.wind.speed,
      pressure:jsonresponse.main.pressure,
      country:jsonresponse.sys.country,
      icon:jsonresponse.weather[0].icon
};
console.log(result);

return result;
  }catch(error){
    seterror("city not found");
  }
  }
  
  const handleChange = (event) => {
    setCity(event.target.value);

  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setload(true);
    console.log("City searched:", city);
    setCity("");
    let newinfo = await getWeather();
    let forecastData = await getForecast();


   if(newinfo){
    updateinfo(newinfo);

   }
   if (forecastData) {
  updateForecast(forecastData);
}
   setload(false);
 };
const getcurrentLocation =() =>{
   navigator.geolocation.getCurrentPosition(
    async(position)=>{
    const lat = position.coords.latitude;
    const long = position.coords.longitude;
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${api_key}&units=metric`
    );
    console.log("Location button clicked");
    console.log(position.coords.latitude);
console.log(position.coords.longitude);
    let data = await response.json();
    console.log(data);
           let newinfo = await getWeather();
let forecastData = await getForecast();

updateinfo(newinfo);
updateForecast(forecastData);
    updateinfo({
       city: data.name,
  temp: data.main.temp,
  tempMin: data.main.temp_min,
  tempMax: data.main.temp_max,
  humidity: data.main.humidity,
  feelsLike: data.main.feels_like,
  weather: data.weather[0].description,
  wind: data.wind.speed,
  pressure: data.main.pressure,
  country: data.sys.country,
  icon: data.weather[0].icon
    });
    
  },(error)=>{
    console.log(error);
    alert("location is denied")
  });
}
const getForecast = async () => {
  let response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${api_key}&units=metric`
  );

  let data = await response.json();

  console.log("Forecast:", data);

  return data.list
    .filter((item, index) => index % 8 === 0)
    .slice(0, 5);
};
  return (
    <div className="searchbox">
      <h2>Search for the weather</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Enter city"
          variant="outlined"
          id="city"
          value={city}
          onChange={handleChange}
          required
        />
        
        <br /><br />
        <Button variant="contained" type="submit">Search</Button>
        <Button onClick={getcurrentLocation} > use MY location</Button>
        {error && (
        <p style={{color:"red"}}>
        {error}
        </p>
      )}
        {load && <CircularProgress/>}
                 <Button
  variant="outlined"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀ Light" : "🌙 Dark"}
</Button>
      </form>
    </div>
  );
  }


