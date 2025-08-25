export interface ComponentNodeData {
  type: 'service' | 'database' | 'cache' | 'queue'
  label: string
  parameters: Record<string, any>
}

export interface BFFNode {
  id: string
  type: string
  data: ComponentNodeData
  position: { x: number; y: number }
}

export interface BFFEdge {
  id: string
  source: string
  target: string
  type?: string
}

export interface BFFFormat {
  nodes: BFFNode[]
  edges: BFFEdge[]
  metadata: {
    version: string
    created: string
    updated: string
  }
}

export interface CouncilQuestion {
  id: string
  node: string
  question: string
  user_answer?: string
  analysis?: string
}

export interface CouncilPersona {
  persona: 'Scalability Guru' | 'Reliability & Resiliency Expert' | 'Security & Compliance Officer' | 'Cost Optimizer'
  questions: CouncilQuestion[]
}

export interface ValidationResult {
  personas: CouncilPersona[]
  sessionId: string
  timestamp: string
}