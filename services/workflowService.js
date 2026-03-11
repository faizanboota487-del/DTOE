import axios from "axios";

export async function getWorkflows() {
  const res = await axios.get("/api/workflows");
  return res.data;
}