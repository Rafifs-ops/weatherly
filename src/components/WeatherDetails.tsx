interface PropTypes {
  directions: string,
  humidity: string,
  windSpeed: string,
  precipitation: string
}

function WeatherDetails({directions, humidity, windSpeed, precipitation}: PropTypes) {
  return (
    <div className="px-3 py-4 flex flex-col space-y-2 m-3">
      <div className="flex flex-col">
        <p className="text-blue-400 text-sm font-bold">WEATHER DETAILS</p>
        <h1 className="font-bold text-2xl">Weather Details</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
        <div className="border-2 flex flex-col justify-center text-center space-y-3 border-gray-100 bg-white rounded-xl p-5">
          <span className="text-6xl">💧</span>
          <p className="text-gray-400">Humidity</p>
          <h1 className="font-bold text-2xl">{humidity}</h1>
        </div>
        <div className="border-2 flex flex-col justify-center text-center space-y-3 border-gray-100 bg-white rounded-xl p-5">
          <span className="text-6xl">💨</span>
          <p className="text-gray-400">Wind Speed</p>
          <h1 className="font-bold text-2xl">{windSpeed}</h1>
        </div>
        <div className="border-2 flex flex-col justify-center text-center space-y-3 border-gray-100 bg-white rounded-xl p-5">
          <span className="text-6xl">🌧️</span>
          <p className="text-gray-400">Precipitation</p>
          <h1 className="font-bold text-2xl">{precipitation}</h1>
        </div>
        <div className="border-2 flex flex-col justify-center text-center space-y-3 border-gray-100 bg-white rounded-xl p-5">
          <span className="text-6xl">🍃</span>
          <p className="text-gray-400">Wind Direction</p>
          <h1 className="font-bold text-2xl">{directions}</h1>
        </div>
      </div>
    </div>
  )
}

export default WeatherDetails;