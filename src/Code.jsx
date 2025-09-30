// src/App.jsx
import { useState } from "react";
import {ShoppingBag, Users, DollarSign, Package, Bell, Search, Menu} from "lucide-react";

function Shop() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-gray-900 text-white transition-all duration-300 flex flex-col`}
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
            <ShoppingBag /> {sidebarOpen && "Dashboard"}
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-700"
          >
            <Package /> {sidebarOpen && "Products"}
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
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

        {/* Dashboard */}
        <main className="p-6 space-y-6 overflow-y-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <DollarSign className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <h2 className="text-xl font-bold">$45,000</h2>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <ShoppingBag className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Orders</p>
                <h2 className="text-xl font-bold">1,245</h2>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Customers</p>
                <h2 className="text-xl font-bold">3,200</h2>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-6 flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Package className="text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Products</p>
                <h2 className="text-xl font-bold">520</h2>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="py-2">Order ID</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3">#1001</td>
                  <td>John Doe</td>
                  <td>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                      Completed
                    </span>
                  </td>
                  <td>$250</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">#1002</td>
                  <td>Jane Smith</td>
                  <td>
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full">
                      Pending
                    </span>
                  </td>
                  <td>$180</td>
                </tr>
                <tr>
                  <td className="py-3">#1003</td>
                  <td>Mike Johnson</td>
                  <td>
                    <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded-full">
                      Canceled
                    </span>
                  </td>
                  <td>$90</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Shop;
