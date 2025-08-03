import dayjs from "dayjs";
import CountrySelector from "./global_components/CountrySelector"
import { useState, useEffect } from "react";
import bg from "/weather-background.jpg";
import { fetchPollution, fetchWeatherByCity } from "./utils/fetchWeather";
import CityTime from "./global_components/CityTime";
import WeatherCard from "./global_components/WeatherCard";
import WindCard from "./global_components/WindCard";
import AirPollution from "./global_components/AirPollution";

function App() {
  const [country, setCountry] = useState("Bangladesh");
  const [city, setCity] = useState("Dhaka");
  const [weather, setWeather] = useState(null);
  const [pollution, setPollution] = useState(null);
  const [time, setTime] = useState(dayjs().format("hh:mm:ss A"));

  useEffect(() => {
    const load = async () => {
        try{
          const response = await fetchWeatherByCity(city);
          const response2 = await fetchPollution(response.coord.lat, response.coord.lon)
          setWeather(response);
          setPollution(response2);
        }
        catch(error){
          alert(error)
        }
    }
    load();
  }, [city])


  return (
    <>
      <div className="min-h-screen bg-cover bg-center bg-no-repeat pt-10" style={{backgroundImage:`url(${bg})`}}>
          <div className="p-10 bg-black/70 rounded-4xl w-[65%] mx-auto">
              <h1 className="text-center text-white text-4xl font-bold mt-4 mb-10">Weather App</h1>
              <p className="text-base text-white font-semibold tracking-widest mb-1">Location: {country} - {city}</p>
              {
                weather?.timezone && <CityTime timezoneOffset={weather?.timezone} />
              }
              <CountrySelector country={country} setCountry={setCountry} city={city} setCity={setCity} /> 
              {
                weather && (
                  <div className="flex justify-between">
                      <WeatherCard weather={weather}/>
                      <WindCard weather={weather}/>
                      <AirPollution data={pollution}/>
                  </div>
                )
              }
          </div>         
      </div>
    </>
  )
}

export default App
