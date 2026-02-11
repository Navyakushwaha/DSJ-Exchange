import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="lg:bg-black bg-[#0b1220] text-gray-400 px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <img className="h-6" src="/images/Logo.png" />
          <li className="curser-ponter">Futures</li>
          <li>Markets</li>
          <li>Assets</li>
          <li>Support Center</li>
          <li>Announcements</li>
        </ul>

        <div className="hidden md:flex items-center gap-4 font-semibold">
          <button className="text-sm">Download</button>
          <button className="text-sm">Login</button>
          <button className="bg-gray-800 px-4 py-1 rounded text-sm">
            Register
          </button>
          <span className="text-sm">🇺🇸 English</span>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <RxCross2 /> : <GiHamburgerMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0b1220] border-t border-gray-700 mt-2 px-4 py-3 space-y-3">

          <div className="flex flex-col gap-2 pt-3">
            <div className="flex gap-5">
              <button className="border px-3 py-1 rounded w-6/12 ">Download</button>
              <button className="border px-3 py-1 rounded w-6/12">Login</button>
            </div>
            <button className="bg-orange-400 px-3 text-black py-1 rounded">Register</button>
          </div>

          <p className="hover:text-orange-500">Futures</p>
          <p className="hover:text-orange-500">Markets</p>
          <p className="hover:text-orange-500">Assets</p>
          <p className="hover:text-orange-500">Support Center</p>
          <p className="hover:text-orange-500">Announcements</p>


        </div>
      )}
    </nav>
  );
}
