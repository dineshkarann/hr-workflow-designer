import { StartNode, EndNode } from './StartEndNodes';
import { TaskNode, ApprovalNode, AutomatedStepNode } from './ProcessNodes';

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};
