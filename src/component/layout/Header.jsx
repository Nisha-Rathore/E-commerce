import React from 'react'
import {Bell, Search} from "lucide-react";

const Header = () => {
  return (
    <div>
         <header className="flex items-center justify-between bg-white p-4 shadow">
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md w-72">
            <Search className="text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent w-full outline-none px-2 text-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell className="text-gray-600" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <img
              src="https://i.pravatar.cc/40?img=12"
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>
    </div>
  )
}

export default Header