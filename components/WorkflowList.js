import { useEffect, useState } from "react";
import { getWorkflows } from "../services/workflowService";

export default function WorkflowList() {
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await getWorkflows();
      setWorkflows(data);
    }
    loadData();
  }, []);

  return (
    <div>
      <h2>Workflows</h2>
      {workflows.map((wf) => (
        <div key={wf.id}>{wf.name}</div>
      ))}
    </div>
  );
}