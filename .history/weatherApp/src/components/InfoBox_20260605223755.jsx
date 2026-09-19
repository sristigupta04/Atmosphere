import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {

  return (
    <div className="infobox">
      <div className='cardcontainer'>
      <Typography variant="h4" gutterBottom>
        Weather Info
      </Typography>

      <Card className='weather-card' 
      sx={{ maxWidth: 345,
       borderRadius: 3, 
       boxShadow: 4 
       }}>
        {/* <CardMedia
          sx={{ height: 180 }}
          title="Weather Image"
        /> */}

        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            {info.city}
          </Typography>

          <Typography 
          variant="body2" 
          color="text.secondary" 
          component="div"
          >
            <p>Temperature: {info.temp}&deg;C</p>
            <p> Humidity: {info.humidity}%</p>
            <p> Min Temp: {info.tempMin}&deg;C</p>
            <p>🌍 Country: {info.country}</p>
             <p>💨 Wind: {info.wind} km/h</p>
               <p>📈 Pressure: {info.pressure}</p>
               {info.icon && (
<img  src={`https://openweathermap.org/img/wn/${info.icon}@4x.png`}
  alt="weather icon"
/>
               )}
             
 
          </Typography>
        </CardContent>
      </Card>
    </div></div>
  );
}
