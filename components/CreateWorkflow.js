import { useState } from "react";
import axios from "axios";

export default function CreateWorkflow() {
  const [name, setName] = useState("");

  const createWorkflow = async () => {
    await axios.post("/api/workflows/create", { name });
    location.reload();
  };

  return (
    <div className="bg-white p-4 shadow rounded mb-6">
      <input
        className="border p-2 mr-2"
        placeholder="Workflow name"
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={createWorkflow}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Create
      </button>
    </div>
  );
}