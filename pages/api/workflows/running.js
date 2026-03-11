import { db } from "../../../lib/db";

export default async function handler(req, res) {
  try {
    const [rows] = await db.query(
      "SELECT * FROM workflows WHERE status='running'"
    );

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}