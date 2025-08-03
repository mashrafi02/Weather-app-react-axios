import React from 'react'
import { FaWind } from "react-icons/fa6";

const WindCard = ({weather}) => {
  return (
    <div className='bg-gray-400/70 rounded-4xl w-[32.5%] mx-auto mt-6 py-10'>
        <h3 className='text-2xl text-white font-bold flex justify-center items-center gap-4'>
            Wind <FaWind className='text-blue-100'/>
        </h3>
        <div className='text-lg font-bold text-white text-center h-full flex flex-col justify-center items-center'>
            <p>Direction: {weather.wind.deg}°</p>
            <p>Gust: {weather.wind.gust} m/s</p>
            <p>Speed: {weather.wind.speed} m/s</p>
        </div>
    </div>
  )
}

export default WindCard