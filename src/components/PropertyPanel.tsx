import React, { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'
import { ComponentNodeData } from '../types'

interface PropertyPanelProps {
  nodeData: ComponentNodeData | null
  nodeId: string | null
  onClose: () => void
  onSave: (nodeId: string, data: ComponentNodeData) => void
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ nodeData, nodeId, onClose, onSave }) => {
  const [formData, setFormData] = useState<ComponentNodeData | null>(null)

  useEffect(() => {
    if (nodeData) {
      setFormData({ ...nodeData })
    }
  }, [nodeData])

  if (!nodeData || !formData || !nodeId) {
    return null
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev!,
      parameters: {
        ...prev!.parameters,
        [field]: value
      }
    }))
  }

  const handleLabelChange = (label: string) => {
    setFormData(prev => ({
      ...prev!,
      label
    }))
  }

  const handleSave = () => {
    onSave(nodeId, formData)
    onClose()
  }

  const renderParameterFields = () => {
    switch (formData.type) {
      case 'service':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instances</label>
              <input
                type="number"
                value={formData.parameters.instances || 1}
                onChange={(e) => handleInputChange('instances', parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CPU Cores</label>
              <input
                type="text"
                value={formData.parameters.cpu || '2 cores'}
                onChange={(e) => handleInputChange('cpu', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Memory</label>
              <input
                type="text"
                value={formData.parameters.memory || '4GB'}
                onChange={(e) => handleInputChange('memory', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Framework</label>
              <select
                value={formData.parameters.framework || 'Express.js'}
                onChange={(e) => handleInputChange('framework', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Express.js">Express.js</option>
                <option value="Spring Boot">Spring Boot</option>
                <option value="Django">Django</option>
                <option value="Flask">Flask</option>
                <option value="FastAPI">FastAPI</option>
              </select>
            </div>
          </>
        )
      case 'database':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Database Type</label>
              <select
                value={formData.parameters.dbType || 'PostgreSQL'}
                onChange={(e) => handleInputChange('dbType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="PostgreSQL">PostgreSQL</option>
                <option value="MySQL">MySQL</option>
                <option value="MongoDB">MongoDB</option>
                <option value="Cassandra">Cassandra</option>
                <option value="DynamoDB">DynamoDB</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Storage</label>
              <input
                type="text"
                value={formData.parameters.storage || '100GB'}
                onChange={(e) => handleInputChange('storage', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">IOPS</label>
              <input
                type="text"
                value={formData.parameters.iops || '1000'}
                onChange={(e) => handleInputChange('iops', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Backup Strategy</label>
              <select
                value={formData.parameters.backup || 'Daily'}
                onChange={(e) => handleInputChange('backup', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="None">None</option>
                <option value="Daily">Daily</option>
                <option value="Hourly">Hourly</option>
                <option value="Real-time">Real-time</option>
              </select>
            </div>
          </>
        )
      case 'cache':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cache Type</label>
              <select
                value={formData.parameters.cacheType || 'Redis'}
                onChange={(e) => handleInputChange('cacheType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Redis">Redis</option>
                <option value="Memcached">Memcached</option>
                <option value="ElastiCache">ElastiCache</option>
                <option value="In-Memory">In-Memory</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Memory</label>
              <input
                type="text"
                value={formData.parameters.memory || '2GB'}
                onChange={(e) => handleInputChange('memory', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">TTL (Time to Live)</label>
              <input
                type="text"
                value={formData.parameters.ttl || '1 hour'}
                onChange={(e) => handleInputChange('ttl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Eviction Policy</label>
              <select
                value={formData.parameters.eviction || 'LRU'}
                onChange={(e) => handleInputChange('eviction', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="LRU">LRU (Least Recently Used)</option>
                <option value="LFU">LFU (Least Frequently Used)</option>
                <option value="FIFO">FIFO (First In, First Out)</option>
                <option value="Random">Random</option>
              </select>
            </div>
          </>
        )
      case 'queue':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Queue Type</label>
              <select
                value={formData.parameters.queueType || 'RabbitMQ'}
                onChange={(e) => handleInputChange('queueType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="RabbitMQ">RabbitMQ</option>
                <option value="Apache Kafka">Apache Kafka</option>
                <option value="Amazon SQS">Amazon SQS</option>
                <option value="Google Pub/Sub">Google Pub/Sub</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Throughput</label>
              <input
                type="text"
                value={formData.parameters.throughput || '1000 msg/s'}
                onChange={(e) => handleInputChange('throughput', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Durability</label>
              <select
                value={formData.parameters.durability || 'Persistent'}
                onChange={(e) => handleInputChange('durability', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Persistent">Persistent</option>
                <option value="Transient">Transient</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Retention</label>
              <input
                type="text"
                value={formData.parameters.retention || '7 days'}
                onChange={(e) => handleInputChange('retention', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="absolute top-0 right-0 w-80 h-full bg-white border-l border-gray-200 shadow-lg z-50">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Node Properties</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="p-4 space-y-4 h-[calc(100%-120px)] overflow-y-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Node Label</label>
          <input
            type="text"
            value={formData.label}
            onChange={(e) => handleLabelChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Component Type</label>
          <input
            type="text"
            value={formData.type}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-500"
          />
        </div>

        {renderParameterFields()}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-3">
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default PropertyPanel