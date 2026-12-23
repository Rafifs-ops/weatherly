import { Search } from 'lucide-react';
import { useState } from 'react';

interface Proptypes {
  setCity: (city: string) => void;
}

function Header({setCity}: Proptypes) {

  const [searchCity, setSearch] = useState('');

  return (
    <div className="px-3 py-1 md:flex w-full mx-3 my-5 md:justify-between justify-center space-y-3 items-center">
      <div className="flex flex-col space-y-2 text-start">
        <p className="text-sm text-blue-400 font-bold">Your Daily Weather</p>
        <h1 className="font-bold text-4xl mb-3">Weather Dashboard</h1>
        <p className="text-sm text-gray-400 mt-2 font-medium">Check the current weather conditions in your chosen city</p>
      </div>
      <form onSubmit={(e) => {e.preventDefault(); setCity(searchCity)}} className="flex md:space-x-2 justify-between items-center border-2 border-gray-200 rounded-md p-1">
        <Search className="text-gray-300" />
        <input type="text" value={searchCity} onChange={(e) => setSearch(e.target.value)} className="py-1 px-3 focus:outline-none font-normal" placeholder="Search City....." />
        <button className="bg-blue-500 py-1 rounded-md font-normal text-white px-3 hover:bg-blue-300" type="submit">search</button>
      </form>
    </div>
  )
}

export default Header;