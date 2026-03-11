import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function RunningWorkflows() {

  const [workflows, setWorkflows] = useState([]);
  const [newWorkflow, setNewWorkflow] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const router = useRouter();

  const fetchWorkflows = async () => {
    const res = await axios.get("/api/workflows");
    setWorkflows(res.data);
  };

  const addWorkflow = async () => {
    if (!newWorkflow) return;

    await axios.post("/api/workflows", {
      name: newWorkflow
    });

    setNewWorkflow("");
    fetchWorkflows();
  };

  const deleteWorkflow = async (id) => {
    await axios.delete(`/api/workflows?id=${id}`);
    fetchWorkflows();
  };

  const startEdit = (wf) => {
    setEditId(wf.id);
    setEditName(wf.name);
  };

  const saveEdit = async () => {
    await axios.put("/api/workflows", {
      id: editId,
      name: editName
    });

    setEditId(null);
    setEditName("");
    fetchWorkflows();
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-4">

      <h2 className="text-xl font-bold mb-4">
        Running Workflows
      </h2>

      <div className="flex mb-4 gap-2">
        <input
          value={newWorkflow}
          onChange={(e) => setNewWorkflow(e.target.value)}
          placeholder="New Workflow"
          className="flex-1 p-2 border rounded"
        />

        <button
          onClick={addWorkflow}
          className="bg-green-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">

        {workflows.map((wf) => (

          <li
            key={wf.id}
            className="p-3 bg-gray-100 rounded flex justify-between items-center"
          >

            {editId === wf.id ? (

              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="border p-1 rounded"
              />

            ) : (

              <span
                onClick={() => router.push(`/workflows/${wf.id}`)}
                className="cursor-pointer"
              >
                {wf.name}
              </span>

            )}

            <div className="flex gap-2">

              {editId === wf.id ? (

                <button
                  onClick={saveEdit}
                  className="bg-blue-500 text-white px-2 rounded"
                >
                  Save
                </button>

              ) : (

                <button
                  onClick={() => startEdit(wf)}
                  className="bg-yellow-500 text-white px-2 rounded"
                >
                  Edit
                </button>

              )}

              <button
                onClick={() => deleteWorkflow(wf.id)}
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