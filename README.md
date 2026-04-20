# HR Workflow Designer

A production-grade HR Workflow Designer module built with React, Vite, TypeScript, Tailwind CSS, and React Flow. This application allows users to build dynamic, drag-and-drop workflow processes (like Employee Onboarding, Approval Chains) featuring customizable nodes, constraint validation, and a simulated mock API backend.

## Architecture

The project is structured into three main logical areas:
- **Canvas (`src/components/canvas/`)**: Houses the core React Flow instance (`WorkflowCanvas.tsx`), the draggable items palette (`Sidebar.tsx`), the right-hand dynamic properties panel (`ConfigurationPanel.tsx`), and the visual simulation execution engine (`SimulationPanel.tsx`).
- **Nodes (`src/components/nodes/`)**: Five distinct custom-styled functional node types (Start, Task, Approval, Automated Step, End), specifically designed for professional HR use cases.
- **API (`src/api/mockApi.ts`)**: Simulates asynchronous network calls to resolve actions (e.g., Send Email, Update ERP) and execute workflow validation via a mocked `POST /simulate` endpoint.

## Design Decisions

1. **State Management & React Flow**: We utilized `ReactFlowProvider` and its native hooks (`useNodesState`, `useEdgesState`) integrated with React's built-in hooks (`useState`, `useCallback`) to centrally lift state to `App.tsx`. 
2. **Controlled Components for Configuration Forms**: The dynamic form within the `ConfigurationPanel.tsx` uses controlled components referencing the currently `selectedNode`. All configuration edits run through a centralized `updateNode` function that synchronizes the updated node metadata back to the React Flow graph state, ensuring predictable updates and single-source-of-truth accuracy.
3. **Tailwind Class Merging**: Implemented a `cn()` function combining `clsx` and `tailwind-merge` (`src/lib/utils.ts`). This standardizes how conditional formatting overlays structural style overrides on nodes (like the blue ring when "selected").
4. **Premium UI Architecture**: Nodes are designed with semantic iconography (`lucide-react`) and muted pastel color-coding corresponding to HR processes, breaking away from standard plain boxes for a rich, vibrant aesthetic.

## Setup Instructions

**Prerequisites:** Node Version Manager (nvm) or Node.js v18+.

1. Clone or navigate to the repository directory.
2. Install the standard dependencies:
   ```bash
   npm install
   ```
3. Start the development server using Vite:
   ```bash
   npm run dev
   ```
4. Open the application in your browser at `http://localhost:5173`.
5. Test out dragging custom nodes from the sidebar, creating edges, selecting a node to configure it in the right pane, and hitting **Run Simulation** to validate the node logic!
