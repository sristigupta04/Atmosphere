


export default function Forecast ({forecast}){
    return (
        <div className="forcast-container">
            <h2>5-days forecast</h2>
           <div className="forecast-cards">
            {forecast.map((days,index)=>{
                <div className="forecast-card" key={index}>
<p>{data.dt_txt.spilt(" ")[0]}</p>
            })}
           </div>
        </div>
    )
}