export default function Metrics({ setView }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">

      <div
        onClick={() => setView("running")}
        className="bg-white p-6 rounded shadow cursor-pointer hover:bg-gray-100"
      >
        Running Workflows
      </div>

      <div
        onClick={() => setView("workers")}
        className="bg-white p-6 rounded shadow cursor-pointer hover:bg-gray-100"
      >
        Active Workers
      </div>

      <div
        onClick={() => setView("completed")}
        className="bg-white p-6 rounded shadow cursor-pointer hover:bg-gray-100"
      >
        Completed Tasks
      </div>

    </div>
  );
}