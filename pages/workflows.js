import Sidebar from "../components/Sidebar";
import TaskGraph from "../components/TaskGraph";
import LogsPanel from "../components/LogsPanel";

export default function Workflows() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">
          Workflow Engine
        </h1>

        <TaskGraph />
        <LogsPanel />
      </div>
    </div>
  );
}