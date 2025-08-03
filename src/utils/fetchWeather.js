import axios from "axios"
import { LuAtSign } from "react-icons/lu";

export const fetchWeatherByCity = async (city) => {
    const response = await axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_KEY}&units=metric`);
    return response.data
}

export const fetchPollution = async (lat, lon) => {
    const response = await axios.get(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_API_KEY}`)
    return response.data
}