import { CiHeadphones } from "react-icons/ci";
import { TiArrowSortedDown } from "react-icons/ti";
export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 px-6 pt-14 pb-6 border-t border-gray-800">
      <button
        className="fixed bottom-73 lg:bottom-60 right-40 lg:right-30 bg-gradient-to-r from-yellow-200 to-green-300 border border-primary  px-5 py-2 rounded-4xl font-semibold 
        shadow-lg hover:bg-gray-200 transition z-50" >
        <div className="flex">
          <div className="text-xl font-bold text-black"><CiHeadphones /></div>&nbsp;
          <div className="text-amber-100">Contact Us</div>
        </div>
      </button>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        <div className="border-r">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            {/* <span className="text-blue-500 font-bold">DSJ</span>
            <span className="text-blue-400">DSJEX</span>
             */}
            <img className="h-6 text-2xl" src="/images/Logo.png" /><span className="text-gray-300">DSJ Exchange</span>
          </h2>

          <div className="mt-6 w-48 border border-gray-700 px-3 py-2 rounded text-sm flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-2">🇺🇸 English</span>
            <span><TiArrowSortedDown /></span>
          </div>
        </div>

        <div className="text-sm">
          <h3 className="text-white font-semibold mb-4">About</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Announcements</li>
            <li className="hover:text-white cursor-pointer">Service Agreement</li>

          </ul>
        </div>

        <div className="text-sm">
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Support center</li>
            <li className="hover:text-white cursor-pointer">Online Customer Service</li>
            <li className="hover:text-white cursor-pointer">Suggestions and Feedback</li>
          </ul>
        </div>

        <div className="text-sm">
          <h3 className="text-white font-semibold mb-4">Service</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Download</li>
            <li className="hover:text-white cursor-pointer">Listing application</li>
            <li className="hover:text-white cursor-pointer">Privacy statement</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-4 text-center text-xs text-gray-500">
        Copyright © 2018-2026 DSJ Exchange All Rights Reserved
      </div>
    </footer>
  );
}
