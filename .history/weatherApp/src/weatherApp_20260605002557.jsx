
import Searchbox from "./components/SearchBox";
import Infobox from "./components/InfoBox";
import { use, useState } from "react";
export default function weatherapp() {
    const [weahterinfo, setweather] = useState({
    city: "Delhi",
    temp: 36.6,
    humidity: 67,
    tempMin: 32,
tempMax: 25.98,
weather:"haze",
feelsLike:67,
    });
    let updateinfo = (result) => {
        setweather(result);
    }
    return (
        <div style= {
            {
                textAlign:"center"
            }
        }>
            <h2> weather app by delta </h2>
            <Searchbox updateinfo={updateinfo}/>
            <Infobox info={weahterinfo}/>

        </div>
    )
}