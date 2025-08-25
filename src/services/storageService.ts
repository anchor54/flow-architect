import { BFFFormat, ValidationResult } from '../types'

interface SessionData {
  bff: BFFFormat
  validationResults?: ValidationResult[]
  answers: Record<string, string>
  lastUpdated: string
}

class StorageService {
  private storageKey = 'flow-architect-sessions'
  
  saveSession(sessionId: string, data: SessionData): void {
    try {
      const sessions = this.getAllSessions()
      sessions[sessionId] = {
        ...data,
        lastUpdated: new Date().toISOString()
      }
      localStorage.setItem(this.storageKey, JSON.stringify(sessions))
    } catch (error) {
      console.error('Failed to save session:', error)
    }
  }
  
  loadSession(sessionId: string): SessionData | null {
    try {
      const sessions = this.getAllSessions()
      return sessions[sessionId] || null
    } catch (error) {
      console.error('Failed to load session:', error)
      return null
    }
  }
  
  getAllSessions(): Record<string, SessionData> {
    try {
      const data = localStorage.getItem(this.storageKey)
      return data ? JSON.parse(data) : {}
    } catch (error) {
      console.error('Failed to load sessions:', error)
      return {}
    }
  }
  
  deleteSession(sessionId: string): void {
    try {
      const sessions = this.getAllSessions()
      delete sessions[sessionId]
      localStorage.setItem(this.storageKey, JSON.stringify(sessions))
    } catch (error) {
      console.error('Failed to delete session:', error)
    }
  }
  
  getSessionList(): Array<{ id: string; lastUpdated: string; nodeCount: number }> {
    try {
      const sessions = this.getAllSessions()
      return Object.entries(sessions).map(([id, data]) => ({
        id,
        lastUpdated: data.lastUpdated,
        nodeCount: data.bff.nodes.length
      }))
      .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    } catch (error) {
      console.error('Failed to get session list:', error)
      return []
    }
  }
  
  saveAnswer(sessionId: string, questionId: string, answer: string): void {
    try {
      const session = this.loadSession(sessionId)
      if (session) {
        session.answers[questionId] = answer
        this.saveSession(sessionId, session)
      }
    } catch (error) {
      console.error('Failed to save answer:', error)
    }
  }
  
  getAnswers(sessionId: string): Record<string, string> {
    try {
      const session = this.loadSession(sessionId)
      return session?.answers || {}
    } catch (error) {
      console.error('Failed to get answers:', error)
      return {}
    }
  }
  
  // Auto-save functionality
  autoSave(sessionId: string, bff: BFFFormat, validationResults?: ValidationResult, answers?: Record<string, string>): void {
    try {
      const session = this.loadSession(sessionId) || {
        bff,
        answers: {},
        lastUpdated: new Date().toISOString()
      }
      
      session.bff = bff
      if (validationResults) {
        session.validationResults = [...(session.validationResults || []), validationResults]
      }
      if (answers) {
        session.answers = { ...session.answers, ...answers }
      }
      
      this.saveSession(sessionId, session)
    } catch (error) {
      console.error('Auto-save failed:', error)
    }
  }
  
  exportSession(sessionId: string): string | null {
    try {
      const session = this.loadSession(sessionId)
      if (!session) return null
      
      return JSON.stringify(session, null, 2)
    } catch (error) {
      console.error('Failed to export session:', error)
      return null
    }
  }
  
  importSession(sessionData: string): string | null {
    try {
      const session = JSON.parse(sessionData) as SessionData
      const sessionId = `imported-${Date.now()}`
      
      // Validate session structure
      if (!session.bff || !session.bff.nodes || !session.bff.edges) {
        throw new Error('Invalid session format')
      }
      
      this.saveSession(sessionId, session)
      return sessionId
    } catch (error) {
      console.error('Failed to import session:', error)
      return null
    }
  }
}

export const storageService = new StorageService()