import React from 'react'
import Layout from '../component/Layout'
import {ShoppingBag, Users, DollarSign, Package} from "lucide-react";

const Home = () => {
  return (
    <div>
        <Layout>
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
        </Layout>
    </div>
  )
}

export default Home