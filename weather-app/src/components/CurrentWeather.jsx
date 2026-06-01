import { WiHumidity, WiStrongWind, WiBarometer, WiDaySunny } from 'react-icons/wi';
import { FiEye, FiThermometer } from 'react-icons/fi';

export default function CurrentWeather({ data }) {
  const { name, sys, main, weather, wind, visibility } = data;
  const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="w-full max-w-xl mx-auto mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold">{name}, {sys.country}</h2>
          <p className="text-white/70 capitalize mt-1">{weather[0].description}</p>
          <p className="text-6xl font-thin mt-3">{Math.round(main.temp)}°C</p>
        </div>
        <img src={icon} alt={weather[0].description} className="w-24 h-24" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
        <Stat icon={<FiThermometer />} label="Feels Like" value={`${Math.round(main.feels_like)}°C`} />
        <Stat icon={<WiHumidity size={22} />} label="Humidity" value={`${main.humidity}%`} />
        <Stat icon={<WiStrongWind size={22} />} label="Wind" value={`${wind.speed} m/s`} />
        <Stat icon={<WiBarometer size={22} />} label="Pressure" value={`${main.pressure} hPa`} />
        <Stat icon={<FiEye />} label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
        <Stat icon={<WiDaySunny size={22} />} label="Condition" value={weather[0].main} />
      </div>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
      <span className="text-white/70">{icon}</span>
      <div>
        <p className="text-xs text-white/50">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
