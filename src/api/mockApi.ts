// import axios from "axios";

// Simulate a delay for the mock API
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ActionResponse {
  id: string;
  name: string;
  description: string;
}

export const fetchActions = async (): Promise<ActionResponse[]> => {
  await delay(800); // mock network latency
  // In a real app this would be: return axios.get('/api/actions').then(res => res.data)
  return [
    { id: "send_email", name: "Send Email", description: "Sends an automated email to the employee." },
    { id: "generate_document", name: "Generate Document", description: "Creates standard HR documentation." },
    { id: "update_database", name: "Update ERP", description: "Updates employee records in the central ERP." },
    { id: "schedule_meeting", name: "Schedule Meeting", description: "Books a calendar event with required participants." },
  ];
};

export const simulateWorkflow = async (workflowData: any): Promise<string[]> => {
  await delay(1200);
  console.log("Simulating workflow data:", workflowData);
  
  // Basic mock validation/simulation return log
  const logs: string[] = [];
  logs.push("Starting simulation...");
  
  if (!workflowData.nodes || workflowData.nodes.length === 0) {
    logs.push("ERROR: No nodes found in the workflow.");
    return logs;
  }

  const startNode = workflowData.nodes.find((n: any) => n.type === "start");
  if (!startNode) logs.push("ERROR: Workflow must have a Start Node.");
  
  const endNode = workflowData.nodes.find((n: any) => n.type === "end");
  if (!endNode) logs.push("ERROR: Workflow must have at least one End Node.");

  if (startNode && endNode) {
    logs.push("SUCCESS: Constraints validated. Workflow structure is sound.");
    logs.push(`Executing ${workflowData.nodes.length} total nodes...`);
    logs.push("Simulation completed successfully.");
  } else {
    logs.push("Simulation failed due to constraint errors.");
  }

  return logs;
};
