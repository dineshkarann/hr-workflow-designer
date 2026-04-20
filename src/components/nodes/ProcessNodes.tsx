import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { ClipboardList, UserCheck, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';

export const TaskNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={cn(
      "min-w-[200px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden",
      selected && "ring-2 ring-indigo-500 border-indigo-500"
    )}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 border-2 border-white bg-slate-400" />
      <div className="bg-blue-50 px-4 py-2 border-b border-blue-100 flex items-center gap-2">
        <div className="p-1 min-w-6 min-h-6 flex items-center justify-center bg-blue-100 rounded-md text-blue-600">
          <ClipboardList size={14} />
        </div>
        <div className="text-xs font-semibold text-blue-900 uppercase tracking-wide truncate">Task</div>
      </div>
      <div className="px-4 text-left py-3 space-y-2">
        <div>
          <div className="text-sm font-semibold text-slate-800">{data.title ? String(data.title) : 'New Task'}</div>
          {!!data.description && <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">{String(data.description)}</div>}
        </div>
        {(!!data.assignee || !!data.dueDate) && (
          <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md border border-slate-100 mt-2">
            {!!data.assignee && <div className="text-[10px] font-medium text-slate-600 bg-slate-200/50 px-2 py-0.5 rounded-full">{String(data.assignee)}</div>}
            {!!data.dueDate && <div className="text-[10px] text-slate-500 font-mono">{String(data.dueDate)}</div>}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 border-2 border-white bg-slate-400" />
    </div>
  );
});

export const ApprovalNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={cn(
      "min-w-[200px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden",
      selected && "ring-2 ring-indigo-500 border-indigo-500"
    )}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 border-2 border-white bg-slate-400" />
      <div className="bg-amber-50 px-4 py-2 border-b border-amber-100 flex items-center gap-2">
        <div className="p-1 min-w-6 min-h-6 flex items-center justify-center bg-amber-100 rounded-md text-amber-600">
          <UserCheck size={14} />
        </div>
        <div className="text-xs font-semibold text-amber-900 uppercase tracking-wide truncate">Approval</div>
      </div>
      <div className="px-4 text-left py-3 space-y-2">
        <div className="text-sm font-semibold text-slate-800">{data.title ? String(data.title) : 'Seek Approval'}</div>
        <div className="text-xs flex items-center gap-1.5 text-slate-600">
          <span className="font-medium text-slate-700">Role:</span>
          {data.approverRole ? String(data.approverRole) : 'Not specified'}
        </div>
        {!!data.autoApproveDays && (
          <div className="text-[10px] text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-100 mt-2">
            Auto-approves in {String(data.autoApproveDays)} days
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 border-2 border-white bg-slate-400" />
    </div>
  );
});

export const AutomatedStepNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={cn(
      "min-w-[200px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden",
      selected && "ring-2 ring-indigo-500 border-indigo-500"
    )}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 border-2 border-white bg-slate-400" />
      <div className="bg-purple-50 px-4 py-2 border-b border-purple-100 flex items-center gap-2">
        <div className="p-1 min-w-6 min-h-6 flex items-center justify-center bg-purple-100 rounded-md text-purple-600">
          <Settings size={14} />
        </div>
        <div className="text-xs font-semibold text-purple-900 uppercase tracking-wide truncate">Automated Step</div>
      </div>
      <div className="px-4 text-left py-3 space-y-2">
        <div className="text-sm font-semibold text-slate-800">{data.title ? String(data.title) : 'System Action'}</div>
        <div className="bg-slate-50 text-xs px-2 py-1.5 border border-slate-100 text-slate-600 rounded">
          {data.actionId ? `Action: ${String(data.actionId)}` : 'No action selected'}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 border-2 border-white bg-slate-400" />
    </div>
  );
});
