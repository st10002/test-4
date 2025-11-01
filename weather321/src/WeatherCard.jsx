import { useState } from "react";

function WeatherCard({ city, temperature,  }) {
  const [temp, setTemp] = useState(temperature);

  function refreshTemp() {
    const newTemp = Math.floor(Math.random() * 41);
    setTemp(newTemp);
  }

  const bgColor = temp > 30 ? "bg-red-500" : temp < 20 ? "bg-blue-500" : "bg-green-500";

  

  return (
    <div className={`p-4 rounded text-white text-center w-56 ${bgColor}`}>
      <h2 className="text-lg font-bold">{city}</h2>
      
      <h1 className="text-2xl my-2">{temp}°C</h1>
      <button
        onClick={refreshTemp}
        className="px-3 py-1 bg-white text-black rounded hover:bg-gray-200"
      >
        Refresh
      </button>
    </div>
  );
}

export default WeatherCard;