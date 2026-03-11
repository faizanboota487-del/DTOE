import { db } from "../../../lib/db";

export default async function handler(req, res) {
    if (req.method === "GET") {
        const { workflow_id } = req.query;
        const [rows] = await db.query(
            `SELECT workflow_workers.id, workers.name
FROM workflow_workers
JOIN workers ON workers.id = workflow_workers.worker_id
WHERE workflow_workers.workflow_id=?`,
            [workflow_id]
        );
        return res.json(rows);
    }
    if (req.method === "POST") {
        const { workflow_id, worker_id } = req.body;
        await db.query(
            "INSERT INTO workflow_workers (workflow_id,worker_id) VALUES (?,?)",
            [workflow_id, worker_id]
        );
        return res.json({ message: "Worker Assigned" });
    }
    if (req.method === "DELETE") {
        const { id } = req.query;
        await db.query(
            "DELETE FROM workflow_workers WHERE id=?",
            [id]
        );
        return res.json({ message: "Worker Removed" });
    }
}