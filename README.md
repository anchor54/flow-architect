# Flow Architect - Backend System Design Validation Tool

Flow Architect is an interactive tool for designing backend system architectures and receiving expert feedback through an AI Council that engages in structured Q&A dialogue.

## Features

### 🎨 Visual Canvas
- Drag-and-drop component placement
- Interactive system architecture design
- Real-time component connections
- Zoom and pan capabilities

### 🧩 Component Library
- **Service Nodes**: Application services with configurable instances, CPU, memory, and frameworks
- **Database Nodes**: Data storage with type, storage, IOPS, and backup configurations
- **Cache Nodes**: Caching layers with memory, TTL, and eviction policies
- **Queue Nodes**: Message queues with throughput, durability, and retention settings

### 🤖 AI Council Validation
Interactive validation system with four expert personas:
- **Scalability Guru**: Focuses on load handling and scaling strategies
- **Reliability & Resiliency Expert**: Addresses failover and backup strategies
- **Security & Compliance Officer**: Reviews encryption, access controls, and data protection
- **Cost Optimizer**: Analyzes infrastructure costs and optimization opportunities

### 💬 Q&A Interaction Model
- AI Council generates targeted questions based on your architecture
- Answer questions directly in the results panel
- Answers persist and influence subsequent validation runs
- Context-aware follow-up questions based on your responses
- Analysis and recommendations after each answer

### 💾 Session Management
- Auto-save functionality (saves every 2 seconds)
- Load and save multiple design sessions
- Export/import session data
- Answer history persistence across sessions

### 📄 Backend Flow Format (BFF) Export
- Structured JSON export of your architecture
- Includes nodes, edges, parameters, and metadata
- Compatible with version control and collaboration tools

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation
```bash
# Navigate to the application directory
cd flow-architect-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Building for Production
```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## Usage Guide

### 1. Creating Your First Design
1. Open the application in your browser at http://localhost:5173
2. Drag components from the sidebar to the canvas
3. Connect components by dragging from connection handles
4. Double-click nodes to configure parameters

### 2. Running Validation
1. Click "Run Validation" to get AI Council feedback
2. Review questions organized by persona tabs
3. Answer questions in the expandable Q&A sections
4. Click "Re-run Analysis" to get refined feedback

### 3. Session Management
1. Use the "Sessions" button to manage your designs
2. Create new sessions for different architectures
3. Export sessions for sharing or backup
4. Import previously saved sessions

### 4. Exporting Your Design
1. Click "Export BFF" to download the JSON format
2. Share or version control your architecture designs
3. Use exported data for documentation or further analysis

## Architecture

### Component Structure
```
flow-architect-app/src/
├── components/          # React components
│   ├── nodes/          # Custom node components
│   ├── FlowArchitect.tsx  # Main application
│   ├── Sidebar.tsx     # Component library
│   ├── ResultsPanel.tsx   # AI Council interface
│   ├── PropertyPanel.tsx  # Node configuration
│   └── SessionManager.tsx # Session management
├── services/           # Business logic
│   ├── councilService.ts  # AI Council validation
│   └── storageService.ts  # Persistence layer
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

### Key Technologies
- **React 19**: UI framework
- **React Flow**: Interactive node-based UI
- **TypeScript**: Type safety and development experience
- **Tailwind CSS**: Styling and responsive design
- **Vite**: Fast development and build tooling
- **Lucide React**: Icon library

## AI Council Personas

### Scalability Guru
- Analyzes load handling capabilities
- Reviews horizontal and vertical scaling strategies
- Questions auto-scaling policies and load balancing
- Focuses on performance bottlenecks

### Reliability & Resiliency Expert
- Examines failover and disaster recovery strategies
- Reviews backup and replication configurations
- Identifies single points of failure
- Questions circuit breakers and error handling

### Security & Compliance Officer
- Reviews data encryption (at rest and in transit)
- Examines authentication and authorization
- Questions API security and access controls
- Focuses on compliance requirements

### Cost Optimizer
- Analyzes infrastructure costs
- Reviews resource utilization
- Questions cost optimization strategies
- Focuses on operational overhead

## Example Workflow

1. **Design**: Drag a Service node, Database node, and Cache node to the canvas
2. **Connect**: Connect Service → Cache → Database with arrows
3. **Configure**: Double-click each node to set parameters (instances, storage, etc.)
4. **Validate**: Click "Run Validation" to get AI Council questions
5. **Answer**: Respond to questions like "How will this handle 10x traffic?"
6. **Refine**: Click "Re-run Analysis" to get follow-up questions and recommendations
7. **Save**: Your session auto-saves and can be exported or shared

## Features Implementation Status

✅ Visual canvas with drag-and-drop functionality  
✅ Predefined component library (Service, DB, Cache, Queue)  
✅ Parameterized nodes with property panels  
✅ Backend Flow Format (BFF) JSON export  
✅ AI Council validation with Q&A interaction model  
✅ Results panel with persona tabs and Q&A interface  
✅ Persistence for user answers and Q&A history  
✅ Session management and context carryover  

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.