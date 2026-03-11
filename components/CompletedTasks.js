export default function CompletedTasks() {
  return (
    <div className="bg-white p-6 rounded-xl shadow mt-4">
      <h2 className="text-xl font-bold mb-4">Completed Tasks</h2>

      <ul className="space-y-2">
        <li className="p-3 bg-gray-100 rounded">Backup Completed</li>
        <li className="p-3 bg-gray-100 rounded">Report Sent</li>
        <li className="p-3 bg-gray-100 rounded">Email Campaign Done</li>
      </ul>
    </div>
  );
}