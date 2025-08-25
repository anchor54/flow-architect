import { Node, Edge } from '@xyflow/react'
import { BFFFormat } from '../types'

export const exportToBFF = (nodes: Node[], edges: Edge[]): BFFFormat => {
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
}

export const downloadBFF = (bff: BFFFormat, filename: string = 'system-design') => {
  const blob = new Blob([JSON.stringify(bff, null, 2)], {
    type: 'application/json'
  })
  
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const loadBFF = (file: File): Promise<BFFFormat> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const bff = JSON.parse(event.target?.result as string)
        resolve(bff)
      } catch (error) {
        reject(new Error('Invalid BFF JSON format'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}