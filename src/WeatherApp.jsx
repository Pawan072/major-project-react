import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";

export default function WeatherApp () {
    const [weatherinfo, setWeatherInfo] = useState({
      city: "Delhi",
      feelsLike: 21.22,
      humidity: 35,
      temp: 22.05,
      tempMax: 22.05,
      tempMin: 22.05,
      weather: "Haze",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{textAlign: "center"}}>
            <h2>Weather App by Sigma</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info ={weatherinfo}/>
        </div>
    )
}