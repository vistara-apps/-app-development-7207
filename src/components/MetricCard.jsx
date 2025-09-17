import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricCard = ({ title, value, change, trend, icon: Icon, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-blue-400 bg-blue-900/20 border-blue-800/30',
    success: 'text-green-400 bg-green-900/20 border-green-800/30',
    warning: 'text-yellow-400 bg-yellow-900/20 border-yellow-800/30',
    danger: 'text-red-400 bg-red-900/20 border-red-800/30'
  }

  const trendColors = {
    up: trend === 'up' ? 'text-green-400' : 'text-red-400',
    down: trend === 'down' ? 'text-green-400' : 'text-red-400'
  }

  return (
    <div className={`bg-gray-800 rounded-lg p-6 border ${colorClasses[color].split(' ').pop()}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color].split(' ')[1]} ${colorClasses[color].split(' ')[2]}`}>
          <Icon className={`w-5 h-5 ${colorClasses[color].split(' ')[0]}`} />
        </div>
        <div className={`flex items-center text-sm ${trendColors[trend]}`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
          {change}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-white mb-1">{value}</p>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </div>
  )
}

export default MetricCard