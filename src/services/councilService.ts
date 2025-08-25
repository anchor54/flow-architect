import { BFFFormat, ValidationResult, CouncilPersona, CouncilQuestion } from '../types'

interface CouncilContext {
  previousAnswers?: Record<string, string>
  sessionHistory?: ValidationResult[]
}

class CouncilService {
  private generateScalabilityQuestions(bff: BFFFormat, context?: CouncilContext): CouncilQuestion[] {
    const questions: CouncilQuestion[] = []
    
    bff.nodes.forEach(node => {
      if (node.data.type === 'service') {
        questions.push({
          id: `scalability-${node.id}-load`,
          node: node.id,
          question: `How will ${node.data.label} handle increased load during peak traffic periods? What's your scaling strategy?`
        })
        
        if (!node.data.parameters.instances || node.data.parameters.instances === 1) {
          questions.push({
            id: `scalability-${node.id}-instances`,
            node: node.id,
            question: `You have only ${node.data.parameters.instances || 1} instance of ${node.data.label}. How will you handle horizontal scaling?`
          })
        }
      }
      
      if (node.data.type === 'database') {
        questions.push({
          id: `scalability-${node.id}-connections`,
          node: node.id,
          question: `How will ${node.data.label} handle connection pooling and concurrent access as user load increases?`
        })
      }
    })

    // Context-aware follow-up questions
    if (context?.previousAnswers) {
      Object.entries(context.previousAnswers).forEach(([questionId, answer]) => {
        if (questionId.includes('scalability') && answer.toLowerCase().includes('load balancer')) {
          const nodeId = questionId.split('-')[1]
          questions.push({
            id: `scalability-${nodeId}-lb-config`,
            node: nodeId,
            question: 'You mentioned using a load balancer. What load balancing algorithm will you use and how will you handle session affinity?'
          })
        }
      })
    }

    return questions
  }

  private generateReliabilityQuestions(bff: BFFFormat, context?: CouncilContext): CouncilQuestion[] {
    const questions: CouncilQuestion[] = []
    
    bff.nodes.forEach(node => {
      if (node.data.type === 'database') {
        questions.push({
          id: `reliability-${node.id}-failover`,
          node: node.id,
          question: `What is the failover strategy if ${node.data.label} goes down? How will you ensure data consistency?`
        })
        
        if (!node.data.parameters.backup || node.data.parameters.backup === 'None') {
          questions.push({
            id: `reliability-${node.id}-backup`,
            node: node.id,
            question: `${node.data.label} has no backup strategy configured. How will you handle data loss scenarios?`
          })
        }
      }
      
      if (node.data.type === 'service') {
        questions.push({
          id: `reliability-${node.id}-circuit-breaker`,
          node: node.id,
          question: `How will ${node.data.label} handle downstream service failures? Do you have circuit breakers implemented?`
        })
      }
    })

    // Check for single points of failure
    const serviceConnections = new Map<string, number>()
    bff.edges.forEach(edge => {
      serviceConnections.set(edge.target, (serviceConnections.get(edge.target) || 0) + 1)
    })

    serviceConnections.forEach((connections, nodeId) => {
      if (connections > 3) {
        const node = bff.nodes.find(n => n.id === nodeId)
        if (node) {
          questions.push({
            id: `reliability-${nodeId}-spof`,
            node: nodeId,
            question: `${node.data.label} is a dependency for ${connections} components. How will you mitigate this single point of failure?`
          })
        }
      }
    })

    return questions
  }

  private generateSecurityQuestions(bff: BFFFormat, context?: CouncilContext): CouncilQuestion[] {
    const questions: CouncilQuestion[] = []
    
    bff.nodes.forEach(node => {
      if (node.data.type === 'database') {
        questions.push({
          id: `security-${node.id}-encryption`,
          node: node.id,
          question: `How is sensitive data encrypted at rest and in transit for ${node.data.label}? What encryption algorithms are you using?`
        })
        
        questions.push({
          id: `security-${node.id}-access`,
          node: node.id,
          question: `What access controls and authentication mechanisms are in place for ${node.data.label}?`
        })
      }
      
      if (node.data.type === 'service') {
        questions.push({
          id: `security-${node.id}-auth`,
          node: node.id,
          question: `How does ${node.data.label} handle authentication and authorization? Are you using JWT, OAuth, or other mechanisms?`
        })
      }
    })

    // Check for external connections
    bff.edges.forEach(edge => {
      const sourceNode = bff.nodes.find(n => n.id === edge.source)
      const targetNode = bff.nodes.find(n => n.id === edge.target)
      
      if (sourceNode && targetNode && sourceNode.data.type === 'service' && targetNode.data.type === 'service') {
        questions.push({
          id: `security-${edge.id}-transport`,
          node: edge.source,
          question: `Communication between ${sourceNode.data.label} and ${targetNode.data.label} - is this using HTTPS/TLS? How are API keys managed?`
        })
      }
    })

    return questions
  }

  private generateCostQuestions(bff: BFFFormat, context?: CouncilContext): CouncilQuestion[] {
    const questions: CouncilQuestion[] = []
    
    bff.nodes.forEach(node => {
      if (node.data.type === 'service') {
        questions.push({
          id: `cost-${node.id}-instances`,
          node: node.id,
          question: `With ${node.data.parameters.instances || 1} instances of ${node.data.label} at ${node.data.parameters.cpu || '2 cores'} and ${node.data.parameters.memory || '4GB'}, what's the estimated monthly cost?`
        })
      }
      
      if (node.data.type === 'database') {
        questions.push({
          id: `cost-${node.id}-storage`,
          node: node.id,
          question: `For ${node.data.label} with ${node.data.parameters.storage || '100GB'} storage and ${node.data.parameters.iops || '1000'} IOPS, have you considered cost optimization strategies?`
        })
      }
    })

    const totalServices = bff.nodes.filter(n => n.data.type === 'service').length
    if (totalServices > 5) {
      questions.push({
        id: `cost-architecture-complexity`,
        node: 'architecture',
        question: `You have ${totalServices} services. Have you considered the operational overhead and cost of managing this microservice architecture?`
      })
    }

    return questions
  }

  async validateArchitecture(bff: BFFFormat, context?: CouncilContext): Promise<ValidationResult> {
    const personas: CouncilPersona[] = [
      {
        persona: 'Scalability Guru',
        questions: this.generateScalabilityQuestions(bff, context)
      },
      {
        persona: 'Reliability & Resiliency Expert', 
        questions: this.generateReliabilityQuestions(bff, context)
      },
      {
        persona: 'Security & Compliance Officer',
        questions: this.generateSecurityQuestions(bff, context)
      },
      {
        persona: 'Cost Optimizer',
        questions: this.generateCostQuestions(bff, context)
      }
    ]

    // Apply context from previous answers
    if (context?.previousAnswers) {
      personas.forEach(persona => {
        persona.questions.forEach(question => {
          const previousAnswer = context.previousAnswers![question.id]
          if (previousAnswer) {
            question.user_answer = previousAnswer
            // Generate analysis based on the answer
            question.analysis = this.analyzeAnswer(question, previousAnswer, bff)
          }
        })
      })
    }

    return {
      personas,
      sessionId: context?.sessionHistory?.[0]?.sessionId || `session-${Date.now()}`,
      timestamp: new Date().toISOString()
    }
  }

  private analyzeAnswer(question: CouncilQuestion, answer: string, bff: BFFFormat): string {
    // Simple analysis based on keywords and context
    const lowerAnswer = answer.toLowerCase()
    
    if (question.id.includes('scalability')) {
      if (lowerAnswer.includes('load balancer') || lowerAnswer.includes('horizontal scaling')) {
        return 'Good approach! Consider implementing auto-scaling policies and monitoring metrics.'
      } else if (lowerAnswer.includes('vertical scaling') || lowerAnswer.includes('bigger server')) {
        return 'Vertical scaling has limits. Consider horizontal scaling for better resilience.'
      }
    }
    
    if (question.id.includes('reliability')) {
      if (lowerAnswer.includes('replica') || lowerAnswer.includes('failover')) {
        return 'Excellent! Make sure to test failover procedures regularly and monitor replication lag.'
      } else if (lowerAnswer.includes('backup')) {
        return 'Backups are important, but consider real-time replication for critical systems.'
      }
    }
    
    if (question.id.includes('security')) {
      if (lowerAnswer.includes('tls') || lowerAnswer.includes('encryption')) {
        return 'Good security practices! Ensure you\'re using strong encryption standards (TLS 1.3, AES-256).'
      } else if (lowerAnswer.includes('jwt') || lowerAnswer.includes('oauth')) {
        return 'Modern authentication approach. Consider token rotation and secure storage.'
      }
    }
    
    if (question.id.includes('cost')) {
      if (lowerAnswer.includes('reserved') || lowerAnswer.includes('spot')) {
        return 'Smart cost optimization! Monitor usage patterns to optimize further.'
      } else if (!lowerAnswer.match(/\$\d+/)) {
        return 'Consider providing specific cost estimates and monitoring spend regularly.'
      }
    }
    
    return 'Thank you for the response. Consider providing more specific details about implementation.'
  }
}

export const councilService = new CouncilService()