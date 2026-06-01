import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ onSearch, history }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city.trim());
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="flex-1 px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/60 outline-none border border-white/30 focus:border-white"
        />
        <button type="submit" className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl border border-white/30 text-white">
          <FiSearch size={20} />
        </button>
      </form>
      {history.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {history.map((h) => (
            <button
              key={h}
              onClick={() => onSearch(h)}
              className="text-sm px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white/80 border border-white/20"
            >
              {h}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
