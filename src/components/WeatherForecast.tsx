import type { Daily } from '../types/weather.types';
import { formatDate, getWeatherInfo } from '../utils/weather';

interface PropTypes {
  daily: Daily,
}

function WeatherForecast({ daily }: PropTypes) {
  return (
    <div className="px-3 py-4 space-y-2 m-3">
      <div className="flex flex-col">
        <p className="text-blue-400 text-sm font-bold">NEXT 5 DAYS</p>
        <h1 className="font-bold text-2xl">Weather Forecasts</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 p-4">
        {
          daily.time.map((date: string, index: number) => {
            const forecastInfo = getWeatherInfo(daily.weather_code[index]);
            return (
              <div key={index} className="border-2 space-y-2 text-center items-center border-gray-100 bg-white rounded-xl p-5">
                <p className="text-gray-400">{index === 0 ? "Today" : formatDate(date)}</p>
                <span className="text-6xl">{forecastInfo.icon}</span>
                <p className="text-gray-400">{forecastInfo.text}</p>
                <div className="flex space-x-5 m-auto justify-center">
                  <h1 className="font-bold text-2xl">{Math.round(daily.temperature_2m_max[index])}°</h1>
                  <h1 className="font-bold text-2xl text-gray-300">{Math.round(daily.temperature_2m_min[index])}°</h1>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default WeatherForecast;