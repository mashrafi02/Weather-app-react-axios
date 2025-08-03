import React from 'react'

const WeatherCard = ({weather}) => {
  const icon = weather.weather[0].icon;
  return (
    <div className='bg-gray-400/70 rounded-4xl w-[32.5%] mx-auto mt-6 py-4'>
        <img className='mx-auto' src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="weather icon" />
        <div className='mt-2 text-lg font-bold text-white text-center'>
            <p>{weather.weather[0].main}</p>
            <p className='mb-2 capitalize'>{weather.weather[0].description}</p>
            <p>{weather.main.temp} °C (feels like {weather.main.feels_like} °C)</p>
            <p>Humidity: {weather.main.humidity} mmHg</p>
        </div>
    </div>
  )
}

export default WeatherCard