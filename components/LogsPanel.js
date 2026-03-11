export default function LogsPanel() {

  const logs = [
    { message: "Workflow started", time: "2 min ago" },
    { message: "Worker connected", time: "5 min ago" },
    { message: "Task completed", time: "10 min ago" },
    { message: "New workflow created", time: "20 min ago" },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h2 className="text-xl font-bold mb-4">System Logs</h2>

      <ul className="space-y-3">
        {logs.map((log, index) => (
          <li
            key={index}
            className="p-3 bg-gray-100 rounded flex justify-between"
          >
            <span>{log.message}</span>
            <span className="text-gray-500 text-sm">{log.time}</span>
          </li>
        ))}
      </ul>

    </div>
  );
}