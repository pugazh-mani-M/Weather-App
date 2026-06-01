export default function Forecast({ data }) {
  return (
    <div className="w-full max-w-xl mx-auto mt-4">
      <h3 className="text-white/80 text-sm font-semibold mb-3 uppercase tracking-wider">5-Day Forecast</h3>
      <div className="grid grid-cols-5 gap-2">
        {data.map((item) => {
          const date = new Date(item.dt_txt);
          const day = date.toLocaleDateString('en-US', { weekday: 'short' });
          const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
          return (
            <div key={item.dt} className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 text-white text-center">
              <p className="text-xs text-white/60">{day}</p>
              <img src={icon} alt={item.weather[0].description} className="w-10 h-10 mx-auto" />
              <p className="text-xs capitalize text-white/70 leading-tight">{item.weather[0].description}</p>
              <p className="text-sm font-semibold mt-1">{Math.round(item.main.temp_max)}°</p>
              <p className="text-xs text-white/50">{Math.round(item.main.temp_min)}°</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
