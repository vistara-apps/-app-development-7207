import React, { useState } from 'react'
import { DollarSign, TrendingDown, Zap, Server, Database } from 'lucide-react'
import MetricChart from './MetricChart'

const CostOptimization = () => {
  const [costInsights, setCostInsights] = useState([
    {
      id: 1,
      type: 'rightsizing',
      title: 'EC2 Instance Rightsizing Opportunity',
      description: '3 m5.xlarge instances are underutilized (avg 23% CPU)',
      potentialSavings: 890,
      confidence: 92,
      resource: 'aws-prod-web-[01-03]',
      recommendation: 'Downsize to m5.large instances',
      status: 'pending'
    },
    {
      id: 2,
      type: 'anomaly',
      title: 'Unusual Storage Cost Spike',
      description: 'S3 storage costs increased 340% in us-east-1',
      potentialSavings: 1250,
      confidence: 87,
      resource: 'prod-data-lake-bucket',
      recommendation: 'Implement S3 Intelligent Tiering',
      status: 'pending'
    },
    {
      id: 3,
      type: 'rightsizing',
      title: 'Database Over-provisioning',
      description: 'RDS instance db.r5.2xlarge shows consistent low utilization',
      potentialSavings: 645,
      confidence: 89,
      resource: 'prod-analytics-db',
      recommendation: 'Migrate to db.r5.xlarge with scheduled scaling',
      status: 'applied'
    }
  ])

  const costTrendData = [
    { name: 'Jan', compute: 8400, storage: 2100, network: 890, database: 3200 },
    { name: 'Feb', compute: 9200, storage: 2300, network: 920, database: 3400 },
    { name: 'Mar', compute: 8800, storage: 2800, network: 1100, database: 3100 },
    { name: 'Apr', compute: 11500, storage: 3200, network: 1300, database: 3600 },
    { name: 'May', compute: 10900, storage: 2900, network: 1200, database: 3400 },
    { name: 'Jun', compute: 9600, storage: 2600, network: 980, database: 3200 },
  ]

  const savingsData = [
    { name: 'Week 1', projected: 2400, actual: 2100 },
    { name: 'Week 2', projected: 2600, actual: 2800 },
    { name: 'Week 3', projected: 2300, actual: 2500 },
    { name: 'Week 4', projected: 2800, actual: 3200 },
  ]

  const applyRecommendation = (id) => {
    setCostInsights(prev => prev.map(insight => 
      insight.id === id ? { ...insight, status: 'applied' } : insight
    ))
  }

  const totalPotentialSavings = costInsights.reduce((sum, insight) => 
    insight.status === 'pending' ? sum + insight.potentialSavings : sum, 0
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Cost Optimization</h1>
          <p className="text-gray-400 mt-1">AI-driven cost analysis and rightsizing recommendations</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Apply All Recommendations
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Generate Cost Report
          </button>
        </div>
      </div>

      {/* Cost Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-green-900/20 border border-green-800/30">
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded">
              -12.3%
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">${totalPotentialSavings.toLocaleString()}</p>
            <p className="text-gray-400 text-sm">Potential Monthly Savings</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-blue-900/20 border border-blue-800/30">
              <Server className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-xs text-yellow-400 bg-yellow-900/20 px-2 py-1 rounded">
              23% avg
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">47</p>
            <p className="text-gray-400 text-sm">Underutilized Resources</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-purple-900/20 border border-purple-800/30">
              <TrendingDown className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded">
              -8.7%
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">$31,200</p>
            <p className="text-gray-400 text-sm">Current Monthly Spend</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-orange-900/20 border border-orange-800/30">
              <Zap className="w-5 h-5 text-orange-400" />
            </div>
            <span className="text-xs text-blue-400 bg-blue-900/20 px-2 py-1 rounded">
              automated
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">12</p>
            <p className="text-gray-400 text-sm">Auto-Applied Optimizations</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Breakdown Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Cost Breakdown</h3>
          <MetricChart 
            data={costTrendData} 
            variant="bar"
            bars={[
              { key: 'compute', color: '#3B82F6', name: 'Compute' },
              { key: 'storage', color: '#10B981', name: 'Storage' },
              { key: 'network', color: '#F59E0B', name: 'Network' },
              { key: 'database', color: '#8B5CF6', name: 'Database' }
            ]}
          />
        </div>

        {/* Savings Tracking */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Projected vs Actual Savings</h3>
          <MetricChart 
            data={savingsData} 
            variant="line"
            lines={[
              { key: 'projected', color: '#6B7280', name: 'Projected' },
              { key: 'actual', color: '#10B981', name: 'Actual' }
            ]}
          />
        </div>
      </div>

      {/* Cost Optimization Recommendations */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Generated Recommendations</h3>
        <div className="space-y-4">
          {costInsights.map((insight) => (
            <div key={insight.id} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      insight.type === 'rightsizing' 
                        ? 'text-blue-400 bg-blue-900/20' 
                        : 'text-orange-400 bg-orange-900/20'
                    }`}>
                      {insight.type === 'rightsizing' ? 'RIGHTSIZING' : 'ANOMALY'}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      insight.status === 'applied' 
                        ? 'text-green-400 bg-green-900/20' 
                        : 'text-yellow-400 bg-yellow-900/20'
                    }`}>
                      {insight.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-400">
                      {insight.confidence}% confidence
                    </span>
                  </div>
                  
                  <h4 className="font-medium text-white mb-1">{insight.title}</h4>
                  <p className="text-gray-300 text-sm mb-2">{insight.description}</p>
                  
                  <div className="bg-gray-800 rounded p-3 mb-3">
                    <p className="text-xs text-gray-400 mb-1">RECOMMENDED ACTION</p>
                    <p className="text-sm text-gray-200">{insight.recommendation}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-400">
                      Resource: <span className="text-gray-200">{insight.resource}</span>
                    </div>
                    <div className="text-green-400 font-medium">
                      ${insight.potentialSavings}/month savings
                    </div>
                  </div>
                </div>
                
                {insight.status === 'pending' && (
                  <button
                    onClick={() => applyRecommendation(insight.id)}
                    className="ml-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Cost Insights */}
      <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-lg p-6 border border-green-800/30">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></div>
          Advanced Cost Intelligence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Usage Pattern Analysis</h4>
            <p className="text-gray-300 text-sm">
              AI detected cyclical usage patterns. Implementing scheduled auto-scaling could reduce costs by an additional 18% without impacting performance.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Cross-Cloud Optimization</h4>
            <p className="text-gray-300 text-sm">
              Analysis suggests migrating non-critical workloads to spot instances across multiple regions could save $4,200/month.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CostOptimization