import React from 'react'
import { countryCityMap } from '../data/countrydata'

const CountrySelector = ({country, city, setCountry, setCity}) => {
  return (
    <div>
        <select
            className='p-2 text-white text-base font-bold mr-8 focus:outline-none border border-white rounded'
            value={country}
            onChange={(e) => {
                const selectedCountry = e.target.value;
                if (selectedCountry !== country) {
                  setCountry(selectedCountry);
                  setCity(countryCityMap[selectedCountry][0]);
                }
              }}
            >
            {
                Object.keys(countryCityMap).map((country,i) => (
                    <option className='text-black' key={i} value={country}>{country}</option>
                ))
            }
        </select>
        <select
            className='p-2 text-white text-base font-bold focus:outline-none border border-white rounded'
            value={city}
            onChange={(e) => {
                const selectedCity = e.target.value;
                if (selectedCity !== city) {
                  setCity(selectedCity);
                }
              }}
            >
            {
                countryCityMap[country].map((city,i) => (
                    <option className='text-black' key={i} value={city}>{city}</option>
                ))
            }
        </select>
    </div>
  )
}

export default CountrySelector