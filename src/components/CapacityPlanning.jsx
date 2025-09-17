import React, { useState } from 'react'
import { TrendingUp, Calendar, Cpu, HardDrive, Zap } from 'lucide-react'
import MetricChart from './MetricChart'

const CapacityPlanning = () => {
  const [timeHorizon, setTimeHorizon] = useState('3months')
  const [selectedMetric, setSelectedMetric] = useState('cpu')

  const capacityData = {
    '1month': [
      { name: 'Week 1', cpu: 65, memory: 72, storage: 45, network: 34 },
      { name: 'Week 2', cpu: 68, memory: 74, storage: 48, network: 37 },
      { name: 'Week 3', cpu: 72, memory: 78, storage: 52, network: 42 },
      { name: 'Week 4', cpu: 75, memory: 81, storage: 55, network: 45 },
    ],
    '3months': [
      { name: 'Month 1', cpu: 68, memory: 75, storage: 50, network: 38 },
      { name: 'Month 2', cpu: 74, memory: 81, storage: 58, network: 44 },
      { name: 'Month 3', cpu: 82, memory: 89, storage: 67, network: 52 },
    ],
    '6months': [
      { name: 'Month 1', cpu: 68, memory: 75, storage: 50, network: 38 },
      { name: 'Month 2', cpu: 74, memory: 81, storage: 58, network: 44 },
      { name: 'Month 3', cpu: 82, memory: 89, storage: 67, network: 52 },
      { name: 'Month 4', cpu: 87, memory: 92, storage: 72, network: 58 },
      { name: 'Month 5', cpu: 91, memory: 95, storage: 78, network: 64 },
      { name: 'Month 6', cpu: 96, memory: 98, storage: 85, network: 71 },
    ]
  }

  const costForecast = [
    { name: 'Current', cost: 31200, optimized: 28800 },
    { name: '1M', cost: 34500, optimized: 31200 },
    { name: '3M', cost: 42300, optimized: 38100 },
    { name: '6M', cost: 51200, optimized: 45800 },
    { name: '12M', cost: 68400, optimized: 60200 },
  ]

  const recommendations = [
    {
      id: 1,
      title: 'Scale Database Cluster',
      urgency: 'high',
      timeframe: '2 weeks',
      description: 'Database CPU utilization will reach critical levels',
      impact: 'Service degradation likely',
      solution: 'Add 2 additional read replicas and upgrade primary instance',
      cost: '+$1,200/month',
      confidence: 94
    },
    {
      id: 2,
      title: 'Storage Expansion Required',
      urgency: 'medium',
      timeframe: '6 weeks',
      description: 'S3 storage growth pattern indicates capacity issues',
      impact: 'Application uploads may fail',
      solution: 'Implement S3 lifecycle policies and expand reserved capacity',
      cost: '+$450/month',
      confidence: 89
    },
    {
      id: 3,
      title: 'Network Bandwidth Upgrade',
      urgency: 'low',
      timeframe: '3 months',
      description: 'CDN and data transfer costs trending upward',
      impact: 'Increased latency for global users',
      solution: 'Upgrade CloudFront distribution and add regional edge locations',
      cost: '+$890/month',
      confidence: 76
    }
  ]

  const urgencyColors = {
    high: 'text-red-400 bg-red-900/20 border border-red-800/30',
    medium: 'text-yellow-400 bg-yellow-900/20 border border-yellow-800/30',
    low: 'text-green-400 bg-green-900/20 border border-green-800/30'
  }

  const getChartLines = () => {
    return [
      { key: selectedMetric, color: '#3B82F6', name: selectedMetric.toUpperCase() },
    ]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Capacity Planning</h1>
          <p className="text-gray-400 mt-1">AI-powered resource forecasting and proactive scaling</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Generate Forecast
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Export Plan
          </button>
        </div>
      </div>

      {/* Capacity Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-blue-900/20 border border-blue-800/30">
              <Cpu className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-xs text-red-400 bg-red-900/20 px-2 py-1 rounded">
              Critical
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">96%</p>
            <p className="text-gray-400 text-sm">Predicted CPU (6M)</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-green-900/20 border border-green-800/30">
              <HardDrive className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-xs text-yellow-400 bg-yellow-900/20 px-2 py-1 rounded">
              Monitor
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">85%</p>
            <p className="text-gray-400 text-sm">Predicted Storage (6M)</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-purple-900/20 border border-purple-800/30">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded">
              +18%
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">$68.4k</p>
            <p className="text-gray-400 text-sm">Predicted Monthly Cost (12M)</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-orange-900/20 border border-orange-800/30">
              <Zap className="w-5 h-5 text-orange-400" />
            </div>
            <span className="text-xs text-blue-400 bg-blue-900/20 px-2 py-1 rounded">
              Ready
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">7</p>
            <p className="text-gray-400 text-sm">Auto-scale Triggers</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Capacity Forecast Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Resource Utilization Forecast</h3>
            <div className="flex space-x-2">
              <select 
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm text-white"
              >
                <option value="cpu">CPU</option>
                <option value="memory">Memory</option>
                <option value="storage">Storage</option>
                <option value="network">Network</option>
              </select>
              <select 
                value={timeHorizon}
                onChange={(e) => setTimeHorizon(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm text-white"
              >
                <option value="1month">1 Month</option>
                <option value="3months">3 Months</option>
                <option value="6months">6 Months</option>
              </select>
            </div>
          </div>
          <MetricChart 
            data={capacityData[timeHorizon]} 
            variant="line"
            lines={getChartLines()}
          />
          <div className="mt-4 text-xs text-gray-400">
            Predictions based on historical usage patterns and business growth projections
          </div>
        </div>

        {/* Cost Forecast */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Cost Forecast</h3>
          <MetricChart 
            data={costForecast} 
            variant="bar"
            bars={[
              { key: 'cost', color: '#EF4444', name: 'Current Path' },
              { key: 'optimized', color: '#10B981', name: 'Optimized' }
            ]}
          />
          <div className="mt-4 text-xs text-gray-400">
            Optimized path includes AI-recommended cost savings and efficient scaling
          </div>
        </div>
      </div>

      {/* Capacity Recommendations */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Generated Capacity Recommendations</h3>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className={`rounded-lg p-4 ${urgencyColors[rec.urgency]}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${urgencyColors[rec.urgency]}`}>
                      {rec.urgency.toUpperCase()} PRIORITY
                    </span>
                    <span className="text-xs text-gray-400">
                      Action needed: {rec.timeframe}
                    </span>
                    <span className="text-xs text-gray-400">
                      {rec.confidence}% confidence
                    </span>
                  </div>
                  <h4 className="font-medium text-white mb-2">{rec.title}</h4>
                  <p className="text-gray-300 text-sm mb-2">{rec.description}</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-sm font-medium text-white mb-1">{rec.cost}</div>
                  <div className="text-xs text-gray-400">estimated cost</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded p-3">
                  <p className="text-xs text-gray-400 mb-1">IMPACT IF NOT ADDRESSED</p>
                  <p className="text-sm text-gray-200">{rec.impact}</p>
                </div>
                <div className="bg-gray-800/50 rounded p-3">
                  <p className="text-xs text-gray-400 mb-1">RECOMMENDED SOLUTION</p>
                  <p className="text-sm text-gray-200">{rec.solution}</p>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 mt-4">
                <button className="px-3 py-1 text-sm text-gray-300 hover:text-white transition-colors">
                  Schedule Later
                </button>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm font-medium transition-colors">
                  Implement Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Capacity Intelligence */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg p-6 border border-blue-800/30">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
          Advanced Capacity Intelligence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Seasonal Patterns</h4>
            <p className="text-gray-300 text-sm">
              AI detected 40% increase in resource usage during Q4. Preparing auto-scaling rules for November surge.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Growth Trajectory</h4>
            <p className="text-gray-300 text-sm">
              Current 12% monthly growth rate suggests need for major infrastructure upgrade by Q2 2024.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Risk Assessment</h4>
            <p className="text-gray-300 text-sm">
              86% probability of capacity constraints in database tier. Recommend immediate action on storage scaling.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CapacityPlanning