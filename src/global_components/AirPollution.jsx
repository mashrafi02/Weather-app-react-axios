import React from 'react'
import { getAirQuality } from '../utils/getAirQuality';

const AirPollution = ({data}) => {
    const values = data.list[0].components;
    const airQuality = getAirQuality(values);
  return (
    <div className='bg-gray-400/70 rounded-4xl w-[32.5%] mx-auto mt-6 py-10'>
        <h3 className='text-2xl text-white font-bold flex justify-center items-center gap-4'>
            Air Quality
        </h3>
        <div className='text-xl font-bold text-white text-center h-full flex flex-col justify-center items-center'>
            <p>{airQuality?.quality}</p>
        </div>
    </div>
  )
}

export default AirPollution