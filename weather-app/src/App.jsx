import { useState } from 'react';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { ImSpinner8 } from 'react-icons/im';

export default function App() {
  const { weather, forecast, loading, error, fetchWeather } = useWeather();
  const [history, setHistory] = useState([]);

  const handleSearch = (city) => {
    fetchWeather(city);
    setHistory((prev) => prev.includes(city) ? prev : [city, ...prev].slice(0, 5));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-800 px-4 py-10">
      <div className="max-w-xl mx-auto">
        <h1 className="text-white text-3xl font-bold text-center mb-8">🌤 Weather App</h1>

        <SearchBar onSearch={handleSearch} history={history} />

        {loading && (
          <div className="flex justify-center mt-12 text-white">
            <ImSpinner8 className="animate-spin" size={36} />
          </div>
        )}

        {error && (
          <div className="mt-6 text-center text-red-300 bg-red-900/30 border border-red-400/30 rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        {!loading && weather && (
          <>
            <CurrentWeather data={weather} />
            {forecast.length > 0 && <Forecast data={forecast} />}
          </>
        )}

        {!loading && !weather && !error && (
          <p className="text-center text-white/40 mt-16 text-sm">Search for a city to see the weather.</p>
        )}
      </div>
    </div>
  );
}
