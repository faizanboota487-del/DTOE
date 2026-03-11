import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Metrics from "../components/Metrics";
import WorkflowList from "../components/WorkflowList";
import CreateWorkflow from "../components/CreateWorkflow";
import RunningWorkflows from "../components/RunningWorkflows";
import ActiveWorkers from "../components/ActiveWorkers";
import CompletedTasks from "../components/CompletedTasks";
import TaskGraph from "../components/TaskGraph";
import LogsPanel from "../components/LogsPanel";

export default function Home() {
  const [view, setView] = useState("");

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">DTOE Dashboard</h1>

        <Metrics setView={setView} />

        {view === "" && (
          <>
            <CreateWorkflow />
            <WorkflowList />
            <TaskGraph />
            <LogsPanel />
          </>
        )}

        {view === "running" && <RunningWorkflows />}
        {view === "workers" && <ActiveWorkers />}
        {view === "completed" && <CompletedTasks />}
      </div>
    </div>
  );
}