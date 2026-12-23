import { Radio } from 'lucide-react';

function Navbar() {
  return (
    <nav className="px-3 py-1 flex w-full m-3 justify-between items-center">
      <div className="block md:flex space-x-2 items-center">
        <img src="/weatherly-logo.png" className="w-20 h-auto" alt="" />
        <p className="font-bold text-2xl">Weatherly</p>
      </div>
      <div>
        <p className="text-md text-gray-400"><Radio /></p>
      </div>
    </nav>
  )
}

export default Navbar;