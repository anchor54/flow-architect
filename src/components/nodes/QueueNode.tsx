import React, { useState } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { MessageSquare, Settings } from 'lucide-react'
import { ComponentNodeData } from '../../types'

const QueueNode: React.FC<NodeProps<ComponentNodeData>> = ({ data, isConnectable }) => {
  const [showParams, setShowParams] = useState(false)

  return (
    <div className="bg-white border-2 border-purple-500 rounded-lg shadow-md min-w-[150px]">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3"
      />
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <MessageSquare className="w-4 h-4 text-purple-600 mr-2" />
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
              <div>Type: {data.parameters.queueType || 'RabbitMQ'}</div>
              <div>Throughput: {data.parameters.throughput || '1000 msg/s'}</div>
              <div>Durability: {data.parameters.durability || 'Persistent'}</div>
              <div>Retention: {data.parameters.retention || '7 days'}</div>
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

export default QueueNode