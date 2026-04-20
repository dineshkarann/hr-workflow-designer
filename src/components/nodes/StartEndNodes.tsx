import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { cn } from '../../lib/utils';

export const StartNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={cn(
      "min-w-[150px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden",
      selected && "ring-2 ring-indigo-500 border-indigo-500"
    )}>
      <div className="bg-emerald-50 px-4 py-2 border-b border-emerald-100 flex items-center gap-2">
        <div className="p-1.5 bg-emerald-100 rounded-full text-emerald-600">
          <Play size={14} className="fill-current" />
        </div>
        <div className="text-xs font-semibold text-emerald-900 tracking-wide uppercase">Start</div>
      </div>
      <div className="px-4 py-3">
        <div className="text-sm font-medium text-slate-700">
          {data.title ? String(data.title) : 'Start Workflow'}
        </div>
        {!!data.metadata && (
          <div className="text-xs text-slate-500 mt-1">{String(data.metadata)}</div>
        )}
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-emerald-500 border-2 border-white"
      />
    </div>
  );
});

export const EndNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={cn(
      "min-w-[150px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden",
      selected && "ring-2 ring-indigo-500 border-indigo-500"
    )}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-rose-500 border-2 border-white"
      />
      <div className="bg-rose-50 px-4 py-2 border-b border-rose-100 flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-rose-100 border-2 border-rose-500" />
        <div className="text-xs font-semibold text-rose-900 tracking-wide uppercase">End</div>
      </div>
      <div className="px-4 py-3">
        <div className="text-sm font-medium text-slate-700">
          {data.endMessage ? String(data.endMessage) : 'Workflow Complete'}
        </div>
      </div>
    </div>
  );
});
