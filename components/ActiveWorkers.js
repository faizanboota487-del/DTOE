import axios from "axios";
import { useEffect, useState } from "react";

export default function ActiveWorkers() {
  const [workers, setWorkers] = useState([]);
  const [newWorker, setNewWorker] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const fetchWorkers = async () => {
    const res = await axios.get("/api/workers");
    setWorkers(res.data);
  };

  const addWorker = async () => {
    if (!newWorker) return;

    await axios.post("/api/workers", { name: newWorker });

    setNewWorker("");
    fetchWorkers();
  };

  const deleteWorker = async (id) => {
    await axios.delete(`/api/workers?id=${id}`);
    fetchWorkers();
  };

  const startEdit = (worker) => {
    setEditId(worker.id);
    setEditName(worker.name);
  };

  const saveEdit = async () => {
    await axios.put("/api/workers", {
      id: editId,
      name: editName,
    });

    setEditId(null);
    setEditName("");
    fetchWorkers();
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-4">
      <h2 className="text-xl font-bold mb-4">Active Workers</h2>

      <div className="flex mb-4 gap-2">
        <input
          type="text"
          placeholder="New Worker Name"
          value={newWorker}
          onChange={(e) => setNewWorker(e.target.value)}
          className="flex-1 p-2 border rounded"
        />

        <button
          onClick={addWorker}
          className="bg-green-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {workers.map((worker) => (
          <li
            key={worker.id}
            className="p-3 bg-gray-100 rounded flex justify-between items-center"
          >
            {editId === worker.id ? (
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="border p-1 rounded"
              />
            ) : (
              <span>{worker.name}</span>
            )}

            <div className="flex gap-2">
              {editId === worker.id ? (
                <button
                  onClick={saveEdit}
                  className="bg-blue-500 text-white px-2 rounded"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(worker)}
                  className="bg-yellow-500 text-white px-2 rounded"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => deleteWorker(worker.id)}
                className="bg-red-600 text-white px-2 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}