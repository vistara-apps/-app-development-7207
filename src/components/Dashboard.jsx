import React, { useState, useEffect } from 'react'
import MetricCard from './MetricCard'
import MetricChart from './MetricChart'
import AlertDisplay from './AlertDisplay'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, DollarSign, Zap } from 'lucide-react'

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    uptime: 99.9,
    mttr: 8.3,
    incidents: 12,
    costSavings: 24500
  })

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'High CPU Usage Detected',
      description: 'Production API server showing 85% CPU utilization',
      time: '2 minutes ago',
      source: 'aws-prod-api-01'
    },
    {
      id: 2,
      type: 'info',
      title: 'Cost Optimization Opportunity',
      description: 'Unused EC2 instances detected in us-west-2',
      time: '15 minutes ago',
      source: 'cost-optimizer'
    },
    {
      id: 3,
      type: 'success',
      title: 'Auto-remediation Successful',
      description: 'Database connection pool reset completed',
      time: '1 hour ago',
      source: 'auto-heal-db'
    }
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        uptime: Math.max(99.0, prev.uptime + (Math.random() - 0.5) * 0.1),
        mttr: Math.max(1, prev.mttr + (Math.random() - 0.5) * 2),
        incidents: Math.max(0, prev.incidents + Math.floor((Math.random() - 0.7) * 2)),
        costSavings: prev.costSavings + Math.floor(Math.random() * 100)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const performanceData = [
    { name: '00:00', cpu: 45, memory: 62, network: 34 },
    { name: '04:00', cpu: 52, memory: 58, network: 28 },
    { name: '08:00', cpu: 78, memory: 74, network: 45 },
    { name: '12:00', cpu: 85, memory: 82, network: 67 },
    { name: '16:00', cpu: 92, memory: 88, network: 78 },
    { name: '20:00', cpu: 76, memory: 71, network: 56 },
  ]

  const costData = [
    { name: 'Jan', actual: 12400, predicted: 12200 },
    { name: 'Feb', actual: 13200, predicted: 13100 },
    { name: 'Mar', actual: 11800, predicted: 12000 },
    { name: 'Apr', actual: 14500, predicted: 14200 },
    { name: 'May', actual: 13900, predicted: 14100 },
    { name: 'Jun', actual: 12600, predicted: 13200 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Infrastructure Overview</h1>
          <p className="text-gray-400 mt-1">AI-powered insights and proactive monitoring</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Run Diagnostics
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="System Uptime"
          value={`${metrics.uptime.toFixed(2)}%`}
          change="+0.1%"
          trend="up"
          icon={CheckCircle}
          color="success"
        />
        <MetricCard
          title="MTTR"
          value={`${metrics.mttr.toFixed(1)}m`}
          change="-2.3m"
          trend="down"
          icon={Zap}
          color="primary"
        />
        <MetricCard
          title="Active Incidents"
          value={metrics.incidents.toString()}
          change="-3"
          trend="down"
          icon={AlertTriangle}
          color="warning"
        />
        <MetricCard
          title="Cost Savings"
          value={`$${metrics.costSavings.toLocaleString()}`}
          change="+$2.1k"
          trend="up"
          icon={DollarSign}
          color="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">System Performance</h3>
          <MetricChart 
            data={performanceData} 
            variant="line"
            lines={[
              { key: 'cpu', color: '#3B82F6', name: 'CPU' },
              { key: 'memory', color: '#10B981', name: 'Memory' },
              { key: 'network', color: '#F59E0B', name: 'Network' }
            ]}
          />
        </div>

        {/* Cost Tracking */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Cost Tracking</h3>
          <MetricChart 
            data={costData} 
            variant="bar"
            bars={[
              { key: 'actual', color: '#3B82F6', name: 'Actual' },
              { key: 'predicted', color: '#6B7280', name: 'Predicted' }
            ]}
          />
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Alerts & Insights</h3>
          <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <AlertDisplay 
              key={alert.id}
              variant={alert.type}
              title={alert.title}
              description={alert.description}
              timestamp={alert.time}
              source={alert.source}
            />
          ))}
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg p-6 border border-blue-800/30">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
          AI-Generated Insights
        </h3>
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Predicted Capacity Issue</h4>
            <p className="text-gray-300 text-sm mb-2">
              Based on current usage patterns, your production database will likely reach 85% capacity within the next 7 days.
            </p>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              View Recommendations →
            </button>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Cost Optimization Opportunity</h4>
            <p className="text-gray-300 text-sm mb-2">
              AI detected 3 underutilized EC2 instances that could be rightsized, saving approximately $890/month.
            </p>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              Review Suggestions →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard