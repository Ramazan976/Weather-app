import { useEffect, useState } from 'react'
import { fetchWeather } from './components/api'


function App() {
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("");
  const [city, setCity] = useState("Baku");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchWeather(city).then(setWeather);
  }, [city])

  const handleSearch = () => {
    if (input) setCity(input);
    setInput("");
  }

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <div className='container'>
        <button className='toggle-btn' onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        <div className='search-bar'>
          <input type="text"
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 placeholder='Enter city'
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {weather && (
          <div className='weather-card'>
            <h2>{weather.name}</h2>
            <p>{weather.weather[0].description}</p>
            <p>Temperature: {weather.main.temp}C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed}m/s</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
