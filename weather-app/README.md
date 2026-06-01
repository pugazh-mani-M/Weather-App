# 🌤 Weather App

A responsive weather application built with React and Vite that shows real-time weather data and a 5-day forecast for any city in the world.

---

## 🚀 Live Features

- 🔍 Search weather by city name
- 🌡 Current temperature, feels like, humidity, wind speed, pressure, and visibility
- 📅 5-Day weather forecast
- 🕓 Recent search history (last 5 cities)
- ⚠️ Friendly error messages for invalid city, bad API key, or rate limits
- 📱 Fully responsive — works on mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI components and state management |
| Vite 8 | Fast development build tool |
| Tailwind CSS v4 | Utility-first styling |
| React Icons | Weather and UI icons |
| OpenWeatherMap API | Live weather and forecast data |

---

## 📁 Project Structure

```
weather-app/
├── public/
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # City search input + history chips
│   │   ├── CurrentWeather.jsx  # Current weather card with stats
│   │   └── Forecast.jsx        # 5-day forecast grid
│   ├── hooks/
│   │   └── useWeather.js       # Custom hook — API calls & state
│   ├── App.jsx                 # Root component
│   ├── index.css               # Tailwind CSS import
│   └── main.jsx                # React entry point
├── .env                        # API key (not committed to git)
├── package.json
└── vite.config.js
```

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up your API key

Create a `.env` file in the root folder:
```
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

> Get a free API key at [openweathermap.org](https://openweathermap.org/api)

### 4. Run the app
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `VITE_WEATHER_API_KEY` | Your OpenWeatherMap API key |

---

## 📸 Screenshots

> Search for any city to see current weather conditions and a 5-day forecast with temperature highs and lows.

---

## 👨‍💻 Author

**Pugazhmani**  
Built as a frontend project to demonstrate React, API integration, and responsive UI design.
