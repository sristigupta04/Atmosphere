// import Forecast from "./components/Forecast";
// import Searchbox from "./components/SearchBox";
// import Infobox from "./components/InfoBox";
// import {  useState } from "react";
// export default function WeatherApp() {
//     const [darkMode, setDarkMode] = useState(false);
//     const [forecast, setForecast] = useState([]);
//     const [weahterinfo, setweather] = useState({
//     city: "Delhi",
//     temp: 36.6,
//     humidity: 67,
//     tempMin: 32,
//     tempMax: 25.98,
//     weather:"haze",
//      feelsLike:67,
//     });
//       let updateinfo = (result) => {
//     setweather(result);
// }
// let updateForecast = (data) => {
//   setForecast(data);
// };
//     return (
//       <div className={darkMode ? "dark" : "light"}>
//         <div style= {{
//                 textAlign:"center"
//             } }>
//         <h2 className="app-title"
//          style={{
//     color: darkMode ? "white" : "#0f172a"
//   }}> Weather-App </h2>
      
//      <Searchbox updateinfo={updateinfo}
//     darkMode={darkMode}
//     updateForecast={updateForecast}
//   setDarkMode={setDarkMode}
//    />
// <Infobox info={weahterinfo}/>
// <Forecast forecast={forecast} />
// </div>
//         </div>
//     )
// }