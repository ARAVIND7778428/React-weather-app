import { useState, useEffect } from 'react';
import "./App.css";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("Chennai");
  const [search, setSearch] = useState("Chennai");

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found");
        }

        if (response.status === 401) {
          throw new Error("Invalid API key.");
        }

        throw new Error("Unable to fetch weather data.");
      }

      const data = await response.json();

      setWeather(data);
      setCity(data.name);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("chennai");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    fetchWeather(search);
  };

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  const formatTime = (timestamp, timezone) => {
    const date = new Date((timestamp + timezone) * 1000);

    return date.toUTCString().slice(17, 22);
  };

  return (
    <div className='app'>
      <div className='weather-container'>

        {/* Header */}
        <header className='header'>
          <h1>🌦️ Weather Dashboard</h1>
          <p>Reacl time weather information around the world</p>
        </header>

        {/* Search */}
        <form className='search-form' onSubmit={handleSearch}>
          <input 
            type="text"
            placeholder='Search City...' 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type='submit'>
            Search
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <div className='status'>
            <div className='spinner'>
              <p>Loading weather...</p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className='error'>
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {/* Weather */}
        {weather && !loading && (
          <main>

            {/* Main Weather card */}
            <section className='main-card'>

              <div className='location'>
                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>

                <p>
                  {weather.weather[0].description}
                </p>
              </div>

              <div className='temprature-section'>
                <img 
                  src={getWeatherIcon(weather.weather[0].icon)}
                  alt={weather.weather[0].description}
                />

                <div className='temprature'>
                  {Math.round(weather.main.temp)}
                  <span>°C</span>
                </div>
              </div>

              <p className='feels-like'>
                Feels Like {Math.round(weather.main.feels_like)}°C
              </p>

            </section>

            {/* Weather metrics */}
            
            <section className='metrics'>

              <div className='metric-card'>
                <div className='metric-icon'>💧</div>
                <div>
                  <p>Humidity</p>
                  <strong>{weather.wind.speed} m/s</strong>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">💨</div>
                <div>
                  <p>Wind Speed</p>
                  <strong>{weather.wind.speed} m/s</strong>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🌡️</div>
                <div>
                  <p>Pressure</p>
                  <strong>{weather.main.pressure} hPa</strong>
                </div>
              </div>

              <div className='metric-card'>
                <div className='metric-icon'>👁️</div>
                <div>
                  <p>Visibility</p>
                  <strong>
                    {(weather.visibility / 1000).toFixed(1)} km
                  </strong>
                </div>
              </div>

              <div className='metric-card'>
                <div className='metric-icon'>🌡️</div>
                <div>
                  <p>Minimum</p>
                  <strong>
                    {Math.round(weather.main.temp_min)}°C
                  </strong>
                </div>
              </div>

              <div className='metric-card'>
                <div className='metric-icon'>🔥</div>
                <div>
                  <p>Maximum</p>
                  <strong>
                    {Math.round(weather.main.temp_max)}°C
                  </strong>
                </div>
              </div>

            </section>

            {/* Sun Information */}

            <section className='sun-card'>

              <div>
                <span>🌅</span>
                <p>Sunrice</p>

                <strong>
                  {formatTime(weather.sys.sunrise, weather.timezone)}
                </strong>
              </div>

              <div>
                <span>🌇</span>
                <p>Sunset</p>

                <strong>
                  {formatTime(
                    weather.sys.sunset,
                    weather.timezone
                  )}
                </strong>
              </div>

            </section>

          </main>
        )}

        {/* Fooeter */}
        
        <footer>
          Weather data powered by OpenWeather
        </footer>

      </div>
    </div>
  );
}

export default App;