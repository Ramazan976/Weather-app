import axios from 'axios'

const API_KEY = "6d80b0596b3ffefa018fb8425b90d578";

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

