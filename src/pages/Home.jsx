import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { WiDaySunny, WiCloudy, WiRain } from "react-icons/wi";

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        // Current weather
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${
            import.meta.env.VITE_WEATHER_API_KEY
          }`
        );
        setWeather(res.data);

        // 5-day forecast
        const res2 = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${
            import.meta.env.VITE_WEATHER_API_KEY
          }`
        );
        setForecast(res2.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    });
  }, []);

  const getIcon = (desc) => {
    if (desc.includes("cloud")) return <WiCloudy size={60} color="#555" />;
    if (desc.includes("rain")) return <WiRain size={60} color="#007bff" />;
    return <WiDaySunny size={60} color="#f39c12" />;
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh", background: "#fff9e6" }}
      >
        <h3>Fetching weather data...</h3>
      </div>
    );
  }

  return (
    <div
      className="p-4"
      style={{ background: "#fff9e6", minHeight: "100vh" }}
    >
      {/* Current Weather */}
      {weather && (
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2">{weather.name}</h2>
          <h1 className="display-3 fw-bold">{Math.round(weather.main.temp)}°C</h1>
          {getIcon(weather.weather[0].description.toLowerCase())}
          <p className="lead text-capitalize">{weather.weather[0].description}</p>
          <p>
            🌡 Humidity: {weather.main.humidity}% | 💨 Wind: {weather.wind.speed} km/h
          </p>
        </div>
      )}

      {/* Graph */}
      {forecast && (
        <div className="mb-5">
          <h4 className="text-center mb-3">Temperature Trend (Today)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={forecast.list.slice(0, 8).map((item) => ({
                time: new Date(item.dt * 1000).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                temp: item.main.temp,
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#f39c12"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Forecast */}
      {forecast && (
        <div className="d-flex justify-content-around flex-wrap">
          {forecast.list.slice(0, 7).map((item, index) => (
            <div key={index} className="text-center mx-2">
              <p>
                {new Date(item.dt * 1000).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </p>
              {getIcon(item.weather[0].description.toLowerCase())}
              <p>
                {Math.round(item.main.temp_max)}° / {Math.round(item.main.temp_min)}°
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
