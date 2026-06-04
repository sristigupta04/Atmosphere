import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function Searchbox({updateinfo}) {
  const [city, setCity] = useState("");
  const url = "https://api.openweathermap.org/data/2.5/weather";
  const api_key = "f20cfc6aa4dc83f7e0c8f9502c61301f"; // your API key

  const getWeather = async ({updateinfo}) => {
    let response = await fetch(`${url}?q=${city}&appid=${api_key}&units=metric`);
  
    let jsonresponse = await response.json();
    console.log(jsonresponse);
let result = {
  city:city,
  temp:jsonresponse.main.temp_min,
   tempMin:jsonresponse.main.temp_min,
    tempMax:jsonresponse.main.temp_max,
     humidity:jsonresponse.main.humidity,
      feelsLike:jsonresponse.main.feelsLike,
      weather:jsonresponse.main.weather[0].description,
        temp:jsonresponse.main.temp_min,
};
console.log(result);
return result;
  };
  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("City searched:", city);
    setCity("");
    let newinfo = await getWeather();
updateinfo(newinfo);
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
      </form>
    </div>
  );
}
