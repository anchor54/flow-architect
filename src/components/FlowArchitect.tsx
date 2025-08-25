import React, { useState, useCallback, useMemo, useEffect } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
  NodeMouseHandler,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import Sidebar from './Sidebar'
import ResultsPanel from './ResultsPanel'
import PropertyPanel from './PropertyPanel'
import SessionManager from './SessionManager'
import ServiceNode from './nodes/ServiceNode'
import DatabaseNode from './nodes/DatabaseNode'
import CacheNode from './nodes/CacheNode'
import QueueNode from './nodes/QueueNode'
import { BFFFormat, ValidationResult, ComponentNodeData } from '../types'
import { councilService } from '../services/councilService'
import { storageService } from '../services/storageService'

const nodeTypes = {
  service: ServiceNode,
  database: DatabaseNode,
  cache: CacheNode,
  queue: QueueNode,
}

const initialNodes: Node[] = []
const initialEdges: Edge[] = []

const FlowArchitect: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [validationResults, setValidationResults] = useState<ValidationResult | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [showPropertyPanel, setShowPropertyPanel] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState(() => `session-${Date.now()}`)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const reactFlowBounds = (event.target as Element).getBoundingClientRect()
      const type = event.dataTransfer.getData('application/reactflow')

      if (typeof type === 'undefined' || !type) {
        return
      }

      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      }

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: {
          type,
          label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
          parameters: {}
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [setNodes]
  )

  const exportBFF = useCallback((): BFFFormat => {
    return {
      nodes: nodes.map(node => ({
        id: node.id,
        type: node.type || 'default',
        data: node.data,
        position: node.position
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type
      })),
      metadata: {
        version: '1.0.0',
        created: new Date().toISOString(),
        updated: new Date().toISOString()
      }
    }
  }, [nodes, edges])

  const onNodeDoubleClick: NodeMouseHandler = useCallback((event, node) => {
    setSelectedNodeId(node.id)
    setShowPropertyPanel(true)
  }, [])

  const handlePropertyPanelSave = useCallback((nodeId: string, nodeData: ComponentNodeData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: nodeData } : node
      )
    )
  }, [setNodes])

  const selectedNode = useMemo(() => {
    return selectedNodeId ? nodes.find(node => node.id === selectedNodeId) : null
  }, [selectedNodeId, nodes])

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (nodes.length > 0 || edges.length > 0) {
        const bff = exportBFF()
        storageService.autoSave(currentSessionId, bff, validationResults || undefined, answers)
      }
    }, 2000) // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(autoSaveTimer)
  }, [nodes, edges, validationResults, answers, currentSessionId, exportBFF])

  // Load saved session on mount
  useEffect(() => {
    const savedSession = storageService.loadSession(currentSessionId)
    if (savedSession) {
      setNodes(savedSession.bff.nodes as Node[])
      setEdges(savedSession.bff.edges as Edge[])
      setAnswers(savedSession.answers)
      if (savedSession.validationResults && savedSession.validationResults.length > 0) {
        setValidationResults(savedSession.validationResults[savedSession.validationResults.length - 1])
      }
    }
  }, [currentSessionId, setNodes, setEdges])

  const handleAnswerUpdate = useCallback((questionId: string, answer: string) => {
    setAnswers(prev => {
      const updated = { ...prev, [questionId]: answer }
      storageService.saveAnswer(currentSessionId, questionId, answer)
      return updated
    })
    
    // Update the validation results with the new answer
    if (validationResults) {
      const updatedResults = { ...validationResults }
      updatedResults.personas = updatedResults.personas.map(persona => ({
        ...persona,
        questions: persona.questions.map(q => 
          q.id === questionId ? { ...q, user_answer: answer } : q
        )
      }))
      setValidationResults(updatedResults)
    }
  }, [currentSessionId, validationResults])

  const runValidation = useCallback(async () => {
    const bff = exportBFF()
    
    try {
      const result = await councilService.validateArchitecture(bff, {
        previousAnswers: answers,
        sessionHistory: validationResults ? [validationResults] : undefined
      })
      
      setValidationResults(result)
      setShowResults(true)
      
      // Save the validation results
      storageService.autoSave(currentSessionId, bff, result, answers)
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }, [exportBFF, answers, validationResults, currentSessionId])

  const handleLoadSession = useCallback((sessionId: string) => {
    const session = storageService.loadSession(sessionId)
    if (session) {
      setNodes(session.bff.nodes as Node[])
      setEdges(session.bff.edges as Edge[])
      setAnswers(session.answers)
      setCurrentSessionId(sessionId)
      setValidationResults(null)
      setShowResults(false)
      
      if (session.validationResults && session.validationResults.length > 0) {
        setValidationResults(session.validationResults[session.validationResults.length - 1])
        setShowResults(true)
      }
    }
  }, [setNodes, setEdges])

  const handleNewSession = useCallback(() => {
    const newSessionId = `session-${Date.now()}`
    setCurrentSessionId(newSessionId)
    setNodes([])
    setEdges([])
    setAnswers({})
    setValidationResults(null)
    setShowResults(false)
    setSelectedNodeId(null)
    setShowPropertyPanel(false)
  }, [setNodes, setEdges])

  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex-1 flex">
        <div className="flex-1 relative">
          <SessionManager
            currentSessionId={currentSessionId}
            onLoadSession={handleLoadSession}
            onNewSession={handleNewSession}
            currentBFF={exportBFF()}
          />
          
          <ReactFlowProvider>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onNodeDoubleClick={onNodeDoubleClick}
              nodeTypes={nodeTypes}
              fitView
              className="bg-gray-100"
            >
              <Background />
              <Controls />
              <MiniMap />
            </ReactFlow>
          </ReactFlowProvider>
          
          <div className="absolute top-4 right-4 z-10 space-y-2">
            <button
              onClick={runValidation}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              Run Validation
            </button>
            <button
              onClick={() => {
                const bff = exportBFF()
                console.log('BFF Export:', JSON.stringify(bff, null, 2))
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium block w-full"
            >
              Export BFF
            </button>
          </div>

          {showPropertyPanel && selectedNode && (
            <PropertyPanel
              nodeData={selectedNode.data as ComponentNodeData}
              nodeId={selectedNodeId}
              onClose={() => {
                setShowPropertyPanel(false)
                setSelectedNodeId(null)
              }}
              onSave={handlePropertyPanelSave}
            />
          )}
        </div>

        {showResults && validationResults && (
          <ResultsPanel
            results={validationResults}
            onClose={() => setShowResults(false)}
            onUpdateAnswer={handleAnswerUpdate}
            onReRunAnalysis={runValidation}
          />
        )}
      </div>
    </div>
  )
}

export default FlowArchitect