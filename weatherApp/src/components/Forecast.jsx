import "./Forecast.css";


export default function Forecast ({forecast}){
    return (
        <div className="forecast-container">
            <h2>5-days forecast</h2>
           <div className="forecast-cards">
            {forecast.map((day,index)=>(
                <div className="forecast-card" key={index}>
<img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt="weather"
            />
            <p>{day.dt_txt.split(" ")[0]}</p>

            <h3>{day.main.temp}°C</h3>

            <p>{day.weather[0].main}</p>
            </div>
            ))}

           </div>
        </div>
    )
}