import React, { useState } from 'react'
import { Clock, AlertTriangle, CheckCircle, Play, Pause, RotateCcw } from 'lucide-react'

const IncidentManagement = () => {
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      title: 'High Memory Usage on Production API',
      severity: 'high',
      status: 'active',
      startTime: '2024-01-10T14:30:00Z',
      description: 'Memory usage on aws-prod-api-01 has exceeded 90% threshold',
      rootCause: 'Memory leak detected in user authentication service',
      steps: [
        { id: 1, name: 'Identify affected services', status: 'completed', automated: false },
        { id: 2, name: 'Restart authentication service', status: 'in-progress', automated: true },
        { id: 3, name: 'Monitor memory recovery', status: 'pending', automated: true },
        { id: 4, name: 'Scale horizontally if needed', status: 'pending', automated: true }
      ]
    },
    {
      id: 2,
      title: 'Database Connection Pool Exhausted',
      severity: 'critical',
      status: 'resolved',
      startTime: '2024-01-10T12:15:00Z',
      endTime: '2024-01-10T12:45:00Z',
      description: 'PostgreSQL connection pool reached maximum capacity',
      rootCause: 'Long-running queries blocking connection returns',
      mttr: '30 minutes'
    }
  ])

  const [selectedIncident, setSelectedIncident] = useState(null)

  const severityColors = {
    low: 'text-green-400 bg-green-900/20',
    medium: 'text-yellow-400 bg-yellow-900/20',
    high: 'text-orange-400 bg-orange-900/20',
    critical: 'text-red-400 bg-red-900/20'
  }

  const statusColors = {
    active: 'text-red-400 bg-red-900/20',
    investigating: 'text-yellow-400 bg-yellow-900/20',
    resolved: 'text-green-400 bg-green-900/20'
  }

  const executeStep = (incidentId, stepId) => {
    setIncidents(prev => prev.map(incident => {
      if (incident.id === incidentId) {
        return {
          ...incident,
          steps: incident.steps.map(step => {
            if (step.id === stepId) {
              return { ...step, status: 'completed' }
            }
            return step
          })
        }
      }
      return incident
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Incident Management</h1>
          <p className="text-gray-400 mt-1">AI-powered incident detection and automated response</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Create Incident
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Run Playbook
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incidents List */}
        <div className="lg:col-span-2 space-y-4">
          {incidents.map((incident) => (
            <div
              key={incident.id}
              className={`bg-gray-800 rounded-lg p-6 border border-gray-700 cursor-pointer transition-colors hover:border-gray-600 ${
                selectedIncident?.id === incident.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedIncident(incident)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${severityColors[incident.severity]}`}>
                    {incident.severity.toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[incident.status]}`}>
                    {incident.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <Clock className="w-4 h-4 mr-1" />
                  {new Date(incident.startTime).toLocaleTimeString()}
                </div>
              </div>
              
              <h3 className="font-semibold text-white mb-2">{incident.title}</h3>
              <p className="text-gray-300 text-sm mb-3">{incident.description}</p>
              
              {incident.rootCause && (
                <div className="bg-gray-700/50 rounded p-3 mb-3">
                  <p className="text-xs text-gray-400 mb-1">AI-IDENTIFIED ROOT CAUSE</p>
                  <p className="text-sm text-gray-200">{incident.rootCause}</p>
                </div>
              )}

              {incident.status === 'resolved' && incident.mttr && (
                <div className="flex items-center text-sm text-green-400">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Resolved in {incident.mttr}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Incident Details */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          {selectedIncident ? (
            <div className="p-6">
              <h3 className="font-semibold text-white mb-4">Automated Response</h3>
              
              {selectedIncident.steps && (
                <div className="space-y-3">
                  {selectedIncident.steps.map((step) => (
                    <div key={step.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : step.status === 'in-progress' ? (
                          <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-500 rounded-full" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-white">{step.name}</p>
                          <p className="text-xs text-gray-400">
                            {step.automated ? 'Automated' : 'Manual'} • {step.status}
                          </p>
                        </div>
                      </div>
                      
                      {step.status === 'pending' && step.automated && (
                        <button
                          onClick={() => executeStep(selectedIncident.id, step.id)}
                          className="p-1 rounded hover:bg-gray-600 text-blue-400 transition-colors"
                        >
                          <Play className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Execute All Automated Steps
                </button>
                <button className="w-full bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Manual Override
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-gray-400">
              <AlertTriangle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Select an incident to view details and automated response options</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights for Incident Management */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-lg p-6 border border-purple-800/30">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse"></div>
          AI-Powered Incident Intelligence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Pattern Recognition</h4>
            <p className="text-gray-300 text-sm">
              AI has identified similar incidents occurring during high-traffic periods. Implementing auto-scaling could prevent 73% of similar issues.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Predictive Alerts</h4>
            <p className="text-gray-300 text-sm">
              Based on current metrics, there's a 68% probability of a database performance issue in the next 2 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IncidentManagement