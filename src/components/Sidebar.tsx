import React from 'react'
import { Server, Database, Zap, MessageSquare } from 'lucide-react'

const componentTypes = [
  {
    type: 'service',
    label: 'Service',
    icon: Server,
    description: 'Application service or microservice'
  },
  {
    type: 'database', 
    label: 'Database',
    icon: Database,
    description: 'Data storage layer'
  },
  {
    type: 'cache',
    label: 'Cache',
    icon: Zap,
    description: 'Caching layer (Redis, Memcached)'
  },
  {
    type: 'queue',
    label: 'Queue',
    icon: MessageSquare,
    description: 'Message queue system'
  }
]

const Sidebar: React.FC = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Flow Architect</h1>
        <p className="text-sm text-gray-600 mt-1">Backend System Design Tool</p>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Components</h3>
          <div className="space-y-2">
            {componentTypes.map((component) => {
              const Icon = component.icon
              return (
                <div
                  key={component.type}
                  draggable
                  onDragStart={(event) => onDragStart(event, component.type)}
                  className="flex items-center p-3 border border-gray-200 rounded-lg cursor-move hover:bg-gray-50 hover:border-gray-300 transition-colors"
                >
                  <Icon className="w-5 h-5 text-gray-600 mr-3" />
                  <div>
                    <div className="font-medium text-sm text-gray-900">{component.label}</div>
                    <div className="text-xs text-gray-500">{component.description}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Instructions</h3>
          <div className="text-xs text-gray-600 space-y-1">
            <p>1. Drag components to canvas</p>
            <p>2. Connect with arrows</p>
            <p>3. Set parameters</p>
            <p>4. Run validation for AI review</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar