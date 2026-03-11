import axios from "axios";
import { useRouter } from "next/router";
import { useEffect,useState } from "react";

export default function WorkflowDetail(){
  const router = useRouter();
  const {id} = router.query;

  const [workers,setWorkers] = useState([]);
  const [allWorkers,setAllWorkers] = useState([]);
  const [selectedWorker,setSelectedWorker] = useState("");

  const loadAssigned = async()=>{
    if(!id) return;
    const res = await axios.get(`/api/workflow-workers?workflow_id=${id}`);
    setWorkers(res.data);
  };

  const loadAllWorkers = async()=>{
    const res = await axios.get("/api/workers");
    setAllWorkers(res.data);
  };

  useEffect(()=>{
    loadAssigned();
    loadAllWorkers();
  },[id]);

  const assignWorker = async()=>{
    if(!selectedWorker){
      alert("Select a worker first");
      return;
    }
    await axios.post("/api/workflow-workers",{workflow_id:id, worker_id:selectedWorker});
    setSelectedWorker("");
    loadAssigned();
  };

  const removeWorker = async(wid)=>{
    await axios.delete(`/api/workflow-workers?id=${wid}`);
    loadAssigned();
  };

  return(
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Workflow {id}</h1>
      <div className="flex gap-2 mb-4">
        <select value={selectedWorker} onChange={(e)=>setSelectedWorker(e.target.value)} className="border p-2 rounded">
          <option value="">Select Worker</option>
          {allWorkers.map(w=>(
            <option key={w.id} value={w.id}>{w.name}</option>
          ))}
        </select>
        <button onClick={assignWorker} className="bg-green-600 text-white px-4 rounded">Assign</button>
      </div>
      <h2 className="font-bold mb-2">Assigned Workers</h2>
      <ul className="space-y-2">
        {workers.map(w=>(
          <li key={w.id} className="p-2 bg-gray-100 rounded flex justify-between">
            <span>{w.name}</span>
            <button onClick={()=>removeWorker(w.id)} className="bg-red-500 text-white px-2 rounded">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}