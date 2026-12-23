import Navbar from "./components/Navbar";
import Header from "./components/Header";
import MainCard from "./components/MainCard";
import WeatherDetails from "./components/WeatherDetails";
import WeatherForecast from "./components/WeatherForecast";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import { useState, useEffect } from "react";
import { loadWeather } from "./services/weather.service";
import type { LoadWeather } from "./types/weather.types";
import { getWeatherInfo, getWindDirection } from "./utils/weather";
import Loading from "./components/Loading";

function App() {

  const [data, setData] = useState<LoadWeather>();
  const [city, setCity] = useState('Jakarta');

  useEffect(() => {
    async function getWeather() {
      const result = await loadWeather(city);
      setData(result)
    }
    getWeather();
  }, [city])

  const { text, icon } = getWeatherInfo(data?.weatherData.current.weather_code, data?.weatherData.current.is_day);
  const directions = getWindDirection(data ? data.weatherData.current.wind_direction_10m : 0);
  const locationName = [data?.location.name, data?.location.admin1, data?.location.country].filter(Boolean).join(", ");
  const currentTemp = data ? data.weatherData.current.temperature_2m : 0;
  const feelsLikeTemp = data ? data.weatherData.current.apparent_temperature : 0;
  const humidity = `${data?.weatherData.current.relative_humidity_2m}%`;
  const windSpeed = `${data?.weatherData.current.wind_speed_10m} km/h`;
  const precipitation = `${data?.weatherData.current.precipitation} mm`;

  const now = new Date();
  const timezone = data ? data.weatherData.timezone : 'Asia/Jakarta';
  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: timezone
  }).format(now);
  const updateTime = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit", minute: "2-digit", timeZone: timezone
  }).format(now);

  if (!data) {
    return (
      <Loading />
    )
  }

  return (
    <div className="px-5 py-3 space-y-3 mr-3 md:mr-5">
      <Navbar />
      <Header setCity={(city: string) => setCity(city)} />
      <MainCard
        text={text}
        icon={icon}
        currentDate={currentDate}
        timezone={timezone}
        feelsLikeTemp={feelsLikeTemp}
        currentTemp={currentTemp}
        locationName={locationName}
        updateTime={updateTime}
        setCity={(city: string) => setCity(city)}
        city={city}
      />
      <WeatherDetails
        humidity={humidity}
        windSpeed={windSpeed}
        precipitation={precipitation} 
        directions={directions}
      />
      {
        data?.weatherData.daily ? (<WeatherForecast daily={data?.weatherData.daily} />) : (<NotFound />)
      }
      <hr className="my-6 border-t border-gray-200" />
      <Footer />
    </div>
  )
}

export default App;