import React from 'react';
import { Play, Square, Settings, UserCheck, ClipboardList } from 'lucide-react';

const nodeTypes = [
  { type: 'start', label: 'Start Node', icon: Play, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' },
  { type: 'task', label: 'Task Node', icon: ClipboardList, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
  { type: 'approval', label: 'Approval Node', icon: UserCheck, color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200' },
  { type: 'automated', label: 'Automated Step', icon: Settings, color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200' },
  { type: 'end', label: 'End Node', icon: Square, color: 'text-rose-600', bg: 'bg-rose-100', border: 'border-rose-200' },
];

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 py-6 px-4 flex flex-col h-full shadow-sm z-10 space-y-6">
      <div>
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Components</h2>
        <div className="space-y-3">
          {nodeTypes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.type}
                className={`flex items-center gap-3 p-3 rounded-lg border ${node.border} hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing bg-slate-50 hover:bg-white`}
                onDragStart={(event) => onDragStart(event, node.type)}
                draggable
              >
                <div className={`p-1.5 rounded-md ${node.bg} ${node.color}`}>
                  <Icon size={16} />
                </div>
                <span className="text-sm font-medium text-slate-700">{node.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="mt-auto pt-6 border-t border-slate-100">
        <p className="text-xs text-slate-500 text-center">
          Drag nodes onto the canvas to construct your HR workflow.
        </p>
      </div>
    </aside>
  );
};
