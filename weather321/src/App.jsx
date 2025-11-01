import WeatherCard from "./WeatherCard";
import "./App.css";

function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <WeatherCard city="Mumbai" condition="Sunny" temp={28} />
    </div>
  );
}

export default App;
