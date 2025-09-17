import React from 'react'
import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react'

const AlertDisplay = ({ variant = 'info', title, description, timestamp, source, onDismiss }) => {
  const variants = {
    info: {
      bg: 'bg-blue-900/20 border-blue-800/30',
      icon: Info,
      iconColor: 'text-blue-400'
    },
    warning: {
      bg: 'bg-yellow-900/20 border-yellow-800/30',
      icon: AlertTriangle,
      iconColor: 'text-yellow-400'
    },
    danger: {
      bg: 'bg-red-900/20 border-red-800/30',
      icon: AlertTriangle,
      iconColor: 'text-red-400'
    },
    success: {
      bg: 'bg-green-900/20 border-green-800/30',
      icon: CheckCircle,
      iconColor: 'text-green-400'
    }
  }

  const config = variants[variant]
  const Icon = config.icon

  return (
    <div className={`${config.bg} border rounded-lg p-4 transition-all hover:bg-opacity-30`}>
      <div className="flex items-start space-x-3">
        <div className={`mt-0.5 ${config.iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-medium text-white text-sm">{title}</h4>
            {onDismiss && (
              <button 
                onClick={onDismiss}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="text-gray-300 text-sm mb-2">{description}</p>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{source}</span>
            <span>{timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertDisplay