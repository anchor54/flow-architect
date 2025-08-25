import React, { useState } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { Zap, Settings } from 'lucide-react'
import { ComponentNodeData } from '../../types'

const CacheNode: React.FC<NodeProps<ComponentNodeData>> = ({ data, isConnectable }) => {
  const [showParams, setShowParams] = useState(false)

  return (
    <div className="bg-white border-2 border-orange-500 rounded-lg shadow-md min-w-[150px]">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3"
      />
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Zap className="w-4 h-4 text-orange-600 mr-2" />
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
              <div>Type: {data.parameters.cacheType || 'Redis'}</div>
              <div>Memory: {data.parameters.memory || '2GB'}</div>
              <div>TTL: {data.parameters.ttl || '1 hour'}</div>
              <div>Eviction: {data.parameters.eviction || 'LRU'}</div>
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

export default CacheNode