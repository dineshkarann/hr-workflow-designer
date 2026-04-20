import { useState, useCallback } from 'react';
import { ReactFlowProvider, useNodesState, useEdgesState, type Node, type Edge } from '@xyflow/react';
import { Sidebar } from './components/canvas/Sidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { ConfigurationPanel } from './components/canvas/ConfigurationPanel';
import { SimulationPanel } from './components/canvas/SimulationPanel';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'start',
    position: { x: 250, y: 100 },
    data: { title: 'Employee Onboarding', metadata: 'Triggered from HRIS' },
  },
];
const initialEdges: Edge[] = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const updateNode = useCallback(
    (id: string, data: any) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === id) {
            node.data = { ...node.data, ...data };
            if (selectedNode?.id === id) {
              setSelectedNode({ ...node });
            }
          }
          return node;
        })
      );
    },
    [selectedNode, setNodes]
  );

  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden font-sans">
      <ReactFlowProvider>
        <Sidebar />
        
        <main className="flex-1 flex flex-col min-w-0">
          <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10 relative">
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">HR Workflow Designer</h1>
              <p className="text-sm text-slate-500 font-medium">Design and simulate custom HR processes</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Connected
              </span>
            </div>
          </header>

          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            setNodes={setNodes}
            setEdges={setEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeSelect={setSelectedNode}
          />

          <SimulationPanel nodes={nodes} edges={edges} />
        </main>

        <ConfigurationPanel 
          selectedNode={selectedNode} 
          updateNode={updateNode} 
          onClose={() => setSelectedNode(null)} 
        />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
