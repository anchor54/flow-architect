import React, { useState } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { Database, Settings } from 'lucide-react'
import { ComponentNodeData } from '../../types'

const DatabaseNode: React.FC<NodeProps<ComponentNodeData>> = ({ data, isConnectable }) => {
  const [showParams, setShowParams] = useState(false)

  return (
    <div className="bg-white border-2 border-green-500 rounded-lg shadow-md min-w-[150px]">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3"
      />
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Database className="w-4 h-4 text-green-600 mr-2" />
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
              <div>Type: {data.parameters.dbType || 'PostgreSQL'}</div>
              <div>Storage: {data.parameters.storage || '100GB'}</div>
              <div>IOPS: {data.parameters.iops || '1000'}</div>
              <div>Backup: {data.parameters.backup || 'Daily'}</div>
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

export default DatabaseNode