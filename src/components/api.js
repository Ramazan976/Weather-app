import axios from 'axios'

const API_KEY = import.meta.env.VITE_API_KEY;

export async function fetchWeather(city) {
    try {
        const res = await axios.get (
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        )
        return res.data
    } catch (err) {
        console.log(err);
    }
}

