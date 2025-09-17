import React from 'react'
import { Bell, Search, User, Settings } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <h1 className="text-xl font-bold text-white">OpsLens</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6 ml-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Monitoring</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Alerts</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Incidents</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Costs</a>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources..."
              className="bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <button className="relative p-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Bell className="w-5 h-5 text-gray-300" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>
          
          <button className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Settings className="w-5 h-5 text-gray-300" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-300" />
            </div>
            <span className="text-sm text-gray-300 hidden sm:block">John Doe</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header