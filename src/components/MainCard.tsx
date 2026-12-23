import { RefreshCcw, ClockCheck } from 'lucide-react';

interface PropTypes {
  text: string,
  icon: string,
  currentDate: string
  timezone: string,
  feelsLikeTemp: number,
  currentTemp: number,
  locationName: string,
  updateTime: string,
  setCity: (city: string) => void;
  city: string
}

function MainCard({ text, icon, currentDate, timezone, feelsLikeTemp, currentTemp, locationName, updateTime, setCity, city }: PropTypes) {

  const currentCity = city;

  return (
    <div className="px-5 py-3 flex flex-col w-full m-3 items-center rounded-xl bg-linear-to-r from-blue-500 via-blue-400 to-blue-300">
      <div className="flex justify-between w-full">
        <div className="flex flex-col space-y-1 text-start text-white mb-3">
          <p className="font-medium text-sm mb-3">Current Weather</p>
          <h1 className="font-bold text-2xl">{locationName}</h1>
          <p className="font-normal text-sm text-gray-300">{currentDate}</p>
        </div>
        <div>
          <button onClick={() => setCity(currentCity)} ><RefreshCcw className="text-white hover:text-gray-400" /></button>
        </div>
      </div>
      <div className="flex items-start space-x-5 w-full m-3 text-white">
        <div>
          <span className="text-6xl">{icon}</span>
        </div>
        <div>
          <div className="flex flex-col space-y-2 text-start">
            <h1 className="font-bold text-4xl md:text-6xl">{currentTemp}° C</h1>
            <p className="text-sm font-bold">{text}</p>
            <p className="text-sm">Feels like <span className='font-bold'>{feelsLikeTemp}° C</span></p>
          </div>
        </div>
      </div>
      <hr className="border-t border-gray-600 my-3" />
      <div className="flex justify-between items-center w-full m-3 text-white">
        <p className="text-sm flex space-x-3 items-center">
          <ClockCheck />
          <span>
            Updated: <span className="font-bold">{updateTime}</span>
          </span>
        </p>
        <p className="text-sm font-bold">{timezone}</p>
      </div>
    </div >
  )
}

export default MainCard;