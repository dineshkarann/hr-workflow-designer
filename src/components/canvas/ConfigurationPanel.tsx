import React, { useEffect, useState } from 'react';
import { type Node } from '@xyflow/react';
import { Settings2, X } from 'lucide-react';
import { type ActionResponse, fetchActions } from '../../api/mockApi';

interface ConfigPanelProps {
  selectedNode: Node | null;
  updateNode: (id: string, data: any) => void;
  onClose: () => void;
}

export const ConfigurationPanel = ({ selectedNode, updateNode, onClose }: ConfigPanelProps) => {
  const [actions, setActions] = useState<ActionResponse[]>([]);

  useEffect(() => {
    if (selectedNode?.type === 'automated') {
      fetchActions().then(setActions);
    }
  }, [selectedNode?.type]);

  if (!selectedNode) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    updateNode(selectedNode.id, {
      ...selectedNode.data,
      [e.target.name]: e.target.value
    });
  };

  const renderFields = () => {
    switch (selectedNode.type) {
      case 'start':
        return (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Title</label>
              <input name="title" value={(selectedNode.data.title as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Employee Onboarding" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Metadata / Description</label>
              <textarea name="metadata" value={(selectedNode.data.metadata as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Triggered by Workday" rows={2} />
            </div>
          </>
        );
      case 'task':
        return (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Task Title</label>
              <input name="title" value={(selectedNode.data.title as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Description</label>
              <textarea name="description" value={(selectedNode.data.description as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" rows={3} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Assignee</label>
              <input name="assignee" value={(selectedNode.data.assignee as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. hr@company.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Due Date</label>
              <input type="date" name="dueDate" value={(selectedNode.data.dueDate as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </>
        );
      case 'approval':
        return (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Approval Step Name</label>
              <input name="title" value={(selectedNode.data.title as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Approver Role</label>
              <select name="approverRole" value={(selectedNode.data.approverRole as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select Role...</option>
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Auto-approve Threshold (Days)</label>
              <input type="number" name="autoApproveDays" value={(selectedNode.data.autoApproveDays as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" min="1" max="30" />
            </div>
          </>
        );
      case 'automated':
        return (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Step Name</label>
              <input name="title" value={(selectedNode.data.title as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">System Action</label>
              <select name="actionId" value={(selectedNode.data.actionId as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select Action...</option>
                {actions.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
          </>
        );
      case 'end':
        return (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">Completion Message</label>
            <input name="endMessage" value={(selectedNode.data.endMessage as string) || ''} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border rounded bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        );
      default:
        return <div className="text-sm text-slate-500">No configurable properties for this node type.</div>;
    }
  };

  return (
    <div className="w-80 bg-slate-50 border-l border-slate-200 h-full flex flex-col shadow-lg">
      <div className="px-4 py-4 border-b border-slate-200 bg-white flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Settings2 size={18} className="text-slate-500" />
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Configuration</h2>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded text-slate-500 transition-colors">
          <X size={16} />
        </button>
      </div>
      <div className="p-5 flex-1 overflow-y-auto space-y-5">
        {renderFields()}
      </div>
    </div>
  );
};
