import React, { useState } from 'react'
import { X, ChevronRight, ChevronDown, MessageCircle, User, Bot } from 'lucide-react'
import { ValidationResult, CouncilPersona } from '../types'

interface ResultsPanelProps {
  results: ValidationResult
  onClose: () => void
  onUpdateAnswer: (questionId: string, answer: string) => void
  onReRunAnalysis: () => void
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ results, onClose, onUpdateAnswer, onReRunAnalysis }) => {
  const [activePersona, setActivePersona] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const handleAnswerSubmit = (questionId: string) => {
    const answer = answers[questionId]
    if (answer?.trim()) {
      onUpdateAnswer(questionId, answer.trim())
    }
  }

  const toggleQuestionExpanded = (questionId: string) => {
    setExpandedQuestions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  const getPersonaColor = (persona: string) => {
    switch (persona) {
      case 'Scalability Guru': return 'text-blue-600 bg-blue-50'
      case 'Reliability & Resiliency Expert': return 'text-green-600 bg-green-50'
      case 'Security & Compliance Officer': return 'text-red-600 bg-red-50'
      case 'Cost Optimizer': return 'text-yellow-600 bg-yellow-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">AI Council Review</h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="flex border-b border-gray-200">
        {results.personas.map((persona, index) => (
          <button
            key={persona.persona}
            onClick={() => setActivePersona(index)}
            className={`flex-1 px-3 py-2 text-xs font-medium border-r border-gray-200 last:border-r-0 ${
              activePersona === index
                ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            {persona.persona.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {results.personas[activePersona] && (
          <div className="p-4">
            <div className={`p-3 rounded-lg mb-4 ${getPersonaColor(results.personas[activePersona].persona)}`}>
              <h3 className="font-semibold text-sm mb-1">
                {results.personas[activePersona].persona}
              </h3>
              <p className="text-xs opacity-80">
                {results.personas[activePersona].questions.length} question(s) for your review
              </p>
            </div>

            <div className="space-y-4">
              {results.personas[activePersona].questions.map((question) => {
                const isExpanded = expandedQuestions.has(question.id)
                const hasAnswer = answers[question.id] || question.user_answer
                
                return (
                  <div key={question.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleQuestionExpanded(question.id)}
                      className="w-full p-3 text-left flex items-start justify-between hover:bg-gray-50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          <Bot className="w-4 h-4 text-blue-600 mr-2" />
                          <span className="text-xs text-gray-500">Question</span>
                        </div>
                        <p className="text-sm text-gray-900">{question.question}</p>
                        {hasAnswer && (
                          <div className="mt-2 flex items-center">
                            <User className="w-3 h-3 text-green-600 mr-1" />
                            <span className="text-xs text-green-600">Answered</span>
                          </div>
                        )}
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-gray-400 ml-2 mt-1" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400 ml-2 mt-1" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 space-y-3">
                        <div className="text-xs text-gray-500">
                          Related to node: <span className="font-mono">{question.node}</span>
                        </div>

                        {question.user_answer && (
                          <div className="bg-green-50 p-2 rounded">
                            <div className="flex items-center mb-1">
                              <User className="w-3 h-3 text-green-600 mr-1" />
                              <span className="text-xs text-green-600 font-medium">Your Previous Answer</span>
                            </div>
                            <p className="text-sm text-gray-800">{question.user_answer}</p>
                          </div>
                        )}

                        {question.analysis && (
                          <div className="bg-blue-50 p-2 rounded">
                            <div className="flex items-center mb-1">
                              <Bot className="w-3 h-3 text-blue-600 mr-1" />
                              <span className="text-xs text-blue-600 font-medium">Council Analysis</span>
                            </div>
                            <p className="text-sm text-gray-800">{question.analysis}</p>
                          </div>
                        )}

                        <div>
                          <textarea
                            value={answers[question.id] || ''}
                            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                            placeholder="Type your answer here..."
                            className="w-full p-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            rows={3}
                          />
                          <button
                            onClick={() => handleAnswerSubmit(question.id)}
                            disabled={!answers[question.id]?.trim()}
                            className="mt-2 px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                          >
                            Submit Answer
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={onReRunAnalysis}
          className="w-full px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700"
        >
          Re-run Analysis
        </button>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Analysis will incorporate your answers and provide refined feedback
        </p>
      </div>
    </div>
  )
}

export default ResultsPanel