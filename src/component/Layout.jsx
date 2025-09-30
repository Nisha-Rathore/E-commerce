import React from 'react'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'

const Layout = ({children}) => {
  return (
    <div>
        <div className="flex h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Header/>
                {children}
            </div>
        </div>
    </div>
  )
}

export default Layout