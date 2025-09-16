import { WiDaySunny, WiCloudy, WiRain, WiThunderstorm } from "react-icons/wi";

const WeatherCard = ({ date, temp, description, city }) => {
  const getIcon = (desc) => {
    if (desc.includes("cloud")) return <WiCloudy size={50} color="#555" />;
    if (desc.includes("rain")) return <WiRain size={50} color="#007bff" />;
    if (desc.includes("thunder")) return <WiThunderstorm size={50} color="#ff4444" />;
    return <WiDaySunny size={50} color="#f39c12" />;
  };

  return (
    <div
      className="card p-3 shadow-sm text-center"
      style={{ background: "#fff9e6", borderRadius: "12px" }}
    >
      {city && <h5 className="mb-2">{city}</h5>}
      {date && <p><strong>{date}</strong></p>}
      {getIcon(description.toLowerCase())}
      <h4 className="mt-2">{temp}°C</h4>
      <p className="text-capitalize">{description}</p>
    </div>
  );
};

export default WeatherCard;
