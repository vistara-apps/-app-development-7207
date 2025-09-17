import React from 'react'
import { 
  BarChart3, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  Zap,
  Settings,
  HelpCircle
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { id: 'costs', label: 'Cost Optimization', icon: DollarSign },
    { id: 'capacity', label: 'Capacity Planning', icon: TrendingUp },
    { id: 'remediation', label: 'Auto-Remediation', icon: Zap },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-gray-800 border-r border-gray-700 overflow-y-auto">
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="mt-8 pt-4 border-t border-gray-700">
          <nav className="space-y-2">
            <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span>Help & Support</span>
            </button>
          </nav>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar