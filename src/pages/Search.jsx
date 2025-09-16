import { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Search = () => {
  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState(null);

  const fetchForecast = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${
          import.meta.env.VITE_WEATHER_API_KEY
        }`
      );
      setForecast(res.data);
    } catch (err) {
      alert("City not found!");
    }
  };

  return (
    <div
      className="text-center"
      style={{ background: "#fff9e6", minHeight: "100vh", padding: "20px" }}
    >
      <h2 className="mb-3">🔍 Search Weather</h2>
      <SearchBar city={city} setCity={setCity} onSearch={fetchForecast} />

      {forecast && (
        <>
          {/* Forecast Cards */}
          <div className="row mt-4">
            <h4 className="mb-3">5-Day Forecast for {forecast.city.name}</h4>
            {forecast.list.slice(0, 5).map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div
                  className="card p-3 shadow-sm text-center forecast-card"
                  style={{
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #fff7d1, #ffe08c)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <h6>{new Date(item.dt * 1000).toLocaleDateString()}</h6>
                  <h4 className="fw-bold">{Math.round(item.main.temp)}°C</h4>
                  <p className="text-capitalize">{item.weather[0].description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Temperature Graph */}
          <div className="mt-5">
            <h5 className="mb-3">📈 Temperature Trend (Next 8 readings)</h5>
            <ResponsiveContainer width="100%" height={300}>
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
                  stroke="#ff7300"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Custom CSS for hover effect */}
      <style>
        {`
          .forecast-card:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            cursor: pointer;
          }
        `}
      </style>
    </div>
  );
};

export default Search;
