import { useState } from 'react';
import { type Node, type Edge } from '@xyflow/react';
import { PlayCircle, Loader2 } from 'lucide-react';
import { simulateWorkflow } from '../../api/mockApi';
import { cn } from '../../lib/utils';

interface SimulationPanelProps {
  nodes: Node[];
  edges: Edge[];
}

export const SimulationPanel = ({ nodes, edges }: SimulationPanelProps) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runSimulation = async () => {
    setIsRunning(true);
    setLogs([]);
    
    // Serialize graph
    const workflowData = {
      nodes: nodes.map(n => ({ id: n.id, type: n.type, data: n.data })),
      edges: edges.map(e => ({ id: e.id, source: e.source, target: e.target }))
    };

    try {
      const resultLogs = await simulateWorkflow(workflowData);
      setLogs(resultLogs);
    } catch (e) {
      setLogs(["ERROR: Simulation failed to connect to the server."]);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="p-4 border-t border-slate-200 bg-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Simulation</h3>
        <button
          onClick={runSimulation}
          disabled={isRunning}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
        >
          {isRunning ? <Loader2 size={16} className="animate-spin" /> : <PlayCircle size={16} />}
          Run Simulation
        </button>
      </div>
      <div className="bg-slate-950 rounded-lg p-4 font-mono text-xs overflow-y-auto h-48 border border-slate-800 relative shadow-inner">
        {logs.length === 0 && !isRunning && (
          <div className="text-slate-500 italic absolute inset-0 flex items-center justify-center">
            Click 'Run Simulation' to test your workflow logic
          </div>
        )}
        <div className="space-y-1.5">
          {logs.map((log, i) => (
            <div key={i} className={cn(
              "text-slate-300",
              log.includes("ERROR") && "text-rose-400 font-semibold",
              log.includes("SUCCESS") && "text-emerald-400 font-semibold"
            )}>
              <span className="text-slate-600 mr-2">{'>'}</span>{log}
            </div>
          ))}
          {isRunning && (
            <div className="text-indigo-400 animate-pulse">
              <span className="text-slate-600 mr-2">{'>'}</span>Processing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
