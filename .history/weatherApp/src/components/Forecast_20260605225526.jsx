


export default function Forecast ({forecast}){
    return (
        <div className="forcast-container">
            <h2>5-days forecast</h2>
           <div className="forecast-cards">
            {forecast.map((days,index)=>{
                <div className="forecast-card" key={index}>
<p>{data.dt_txt.spilt(" ")[0]}</p>
<img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt=""
            />
            <h3>{day.main.temp}°C</h3>

            <p>{day.weather[0].main}</p>
            </div>
            })}

           </div>
        </div>
    )
}