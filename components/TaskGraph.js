export default function TaskGraph() {
  const data = [
    { name: "Mon", tasks: 12 },
    { name: "Tue", tasks: 18 },
    { name: "Wed", tasks: 10 },
    { name: "Thu", tasks: 22 },
    { name: "Fri", tasks: 16 },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Task Activity</h2>

      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.name}</span>
              <span>{item.tasks}</span>
            </div>

            <div className="w-full bg-gray-200 h-3 rounded">
              <div
                className="bg-blue-500 h-3 rounded"
                style={{ width: `${item.tasks * 3}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}