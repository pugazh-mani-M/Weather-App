import { useState, useCallback } from 'react';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'YOUR_API_KEY';
const BASE = 'https://api.openweathermap.org/data/2.5';

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      const [wRes, fRes] = await Promise.all([
        fetch(`${BASE}/weather?q=${city}&appid=${API_KEY}&units=metric`),
        fetch(`${BASE}/forecast?q=${city}&appid=${API_KEY}&units=metric`),
      ]);

      if (!wRes.ok) {
        const errData = await wRes.json().catch(() => ({}));
        const msg = errData.message || '';
        if (wRes.status === 404) throw new Error('City not found. Please check the city name.');
        if (wRes.status === 401) throw new Error('Invalid API key. Please set a valid OpenWeatherMap API key.');
        if (wRes.status === 429) throw new Error('Too many requests. Please wait a moment and try again.');
        throw new Error(msg || 'Failed to fetch weather. Please try again.');
      }

      const [wData, fData] = await Promise.all([wRes.json(), fRes.json()]);
      setWeather(wData);

      const daily = fData.list.filter((item) => item.dt_txt.includes('12:00:00')).slice(0, 5);
      setForecast(daily);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, forecast, loading, error, fetchWeather };
}
