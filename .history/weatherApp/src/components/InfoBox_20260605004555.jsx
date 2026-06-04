import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {
  const info = {
    city: "Delhi",
    temp: 36.6,
    humidity: 67,
    tempMin: 32,
  };

  return (
    <div className="infobox">
      <Typography variant="h4" gutterBottom>
        Weather Info
      </Typography>

      <Card sx={{ maxWidth: 345, borderRadius: 3, boxShadow: 4 }}>
        <CardMedia
          sx={{ height: 180 }}
          image="https://media.istockphoto.com/id/1342412685/photo/dust-storm-in-the-desert.jpg?s=1024x1024&w=is&k=20&c=ow7wBB1RNjytOPP78DB3eyYKBYBZcQA6Q7NLfs7u2ss="
          title="Weather Image"
        />

        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            {info.city}
          </Typography>

          <Typography variant="body2" color="text.secondary" component="div">
            <p>🌡 Temperature: {info.temp}&deg;C</p>
            <p>💧 Humidity: {info.humidity}%</p>
            <p>🌤 Min Temp: {info.tempMin}&deg;C</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
