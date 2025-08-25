import React, { useState, useEffect } from 'react'
import { Save, FolderOpen, Trash2, Download, Upload } from 'lucide-react'
import { storageService } from '../services/storageService'
import { BFFFormat } from '../types'

interface SessionManagerProps {
  currentSessionId: string
  onLoadSession: (sessionId: string) => void
  onNewSession: () => void
  currentBFF: BFFFormat
}

interface SessionItem {
  id: string
  lastUpdated: string
  nodeCount: number
}

const SessionManager: React.FC<SessionManagerProps> = ({
  currentSessionId,
  onLoadSession,
  onNewSession,
  currentBFF
}) => {
  const [sessions, setSessions] = useState<SessionItem[]>([])
  const [showManager, setShowManager] = useState(false)

  useEffect(() => {
    refreshSessions()
  }, [])

  const refreshSessions = () => {
    setSessions(storageService.getSessionList())
  }

  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this session?')) {
      storageService.deleteSession(sessionId)
      refreshSessions()
    }
  }

  const handleExportSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const sessionData = storageService.exportSession(sessionId)
    if (sessionData) {
      const blob = new Blob([sessionData], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `flow-architect-session-${sessionId}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  }

  const handleImportSession = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const sessionData = event.target?.result as string
          const sessionId = storageService.importSession(sessionData)
          if (sessionId) {
            refreshSessions()
            onLoadSession(sessionId)
            setShowManager(false)
          } else {
            alert('Failed to import session. Please check the file format.')
          }
        } catch (error) {
          alert('Invalid session file format.')
        }
      }
      reader.readAsText(file)
    }
    // Reset the input
    e.target.value = ''
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  if (!showManager) {
    return (
      <div className="absolute top-4 left-4 z-10">
        <button
          onClick={() => setShowManager(true)}
          className="px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium shadow-sm flex items-center"
        >
          <FolderOpen className="w-4 h-4 mr-2" />
          Sessions
        </button>
      </div>
    )
  }

  return (
    <div className="absolute top-4 left-4 z-50 bg-white border border-gray-300 rounded-lg shadow-lg w-80">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900">Session Manager</h3>
          <button
            onClick={() => setShowManager(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onNewSession}
            className="flex-1 px-3 py-2 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 flex items-center justify-center"
          >
            <Save className="w-3 h-3 mr-1" />
            New Session
          </button>
          
          <label className="flex-1 px-3 py-2 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 flex items-center justify-center cursor-pointer">
            <Upload className="w-3 h-3 mr-1" />
            Import
            <input
              type="file"
              accept=".json"
              onChange={handleImportSession}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="max-h-60 overflow-y-auto">
        {sessions.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            No saved sessions found
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {sessions.map((session) => (
              <div
                key={session.id}
                className={`p-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between ${
                  session.id === currentSessionId ? 'bg-blue-50 border-l-2 border-blue-500' : ''
                }`}
                onClick={() => {
                  onLoadSession(session.id)
                  setShowManager(false)
                }}
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {session.id === currentSessionId ? 'Current Session' : `Session ${session.id.slice(-8)}`}
                  </div>
                  <div className="text-xs text-gray-500">
                    {session.nodeCount} components • {formatDate(session.lastUpdated)}
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 ml-2">
                  <button
                    onClick={(e) => handleExportSession(session.id, e)}
                    className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600"
                    title="Export session"
                  >
                    <Download className="w-3 h-3" />
                  </button>
                  
                  {session.id !== currentSessionId && (
                    <button
                      onClick={(e) => handleDeleteSession(session.id, e)}
                      className="p-1 hover:bg-red-100 rounded text-gray-400 hover:text-red-600"
                      title="Delete session"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SessionManager