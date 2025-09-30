import React, { useState } from 'react'
import {ShoppingBag, Users, DollarSign, Package,Menu, CarTaxiFront, Dice1, Cuboid, Database, HelpingHand, HelpCircle, IterationCcw} from "lucide-react";
import { Link } from 'react-router-dom';


 

const Sidebar = () => {
   const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div>
        <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-gray-900 text-white transition-all duration-300 flex flex-col max-h-screen`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold">{sidebarOpen ? "E-Shop Admin" : "EA"}</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-300"
          >
            <Menu />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-4">
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <Database /> {sidebarOpen && "Dashboard"}
          </a>
          <Link to ="/product"><a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <Package /> {sidebarOpen && "Products"}
          </a></Link>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <IterationCcw /> {sidebarOpen && "Categories"}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <Users /> {sidebarOpen && "Customers"}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <DollarSign /> {sidebarOpen && "Orders"}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <ShoppingBag/> {sidebarOpen && "Your Cart"}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <HelpCircle /> {sidebarOpen && "Help"}
          </a>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="Admin"
              className="w-10 h-10 rounded-full"
            />
            {sidebarOpen && (
              <div>
                <p className="font-semibold">Admin</p>
                <p className="text-xs text-gray-400">admin@eshop.com</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar