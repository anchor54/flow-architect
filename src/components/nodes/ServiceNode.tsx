import React, { useState } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { Server, Settings } from 'lucide-react'
import { ComponentNodeData } from '../../types'

const ServiceNode: React.FC<NodeProps<ComponentNodeData>> = ({ data, isConnectable }) => {
  const [showParams, setShowParams] = useState(false)

  return (
    <div className="bg-white border-2 border-blue-500 rounded-lg shadow-md min-w-[150px]">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3"
      />
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Server className="w-4 h-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-gray-900">{data.label}</span>
          </div>
          <button
            onClick={() => setShowParams(!showParams)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Settings className="w-3 h-3 text-gray-500" />
          </button>
        </div>
        
        {showParams && (
          <div className="mt-2 pt-2 border-t border-gray-200">
            <div className="text-xs text-gray-600 space-y-1">
              <div>Type: {data.type}</div>
              <div>Instances: {data.parameters.instances || 1}</div>
              <div>CPU: {data.parameters.cpu || '2 cores'}</div>
              <div>Memory: {data.parameters.memory || '4GB'}</div>
            </div>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="w-3 h-3"
      />
    </div>
  )
}

export default ServiceNode