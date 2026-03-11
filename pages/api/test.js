import { db } from "@/lib/db";

export default async function handler(req, res) {
  try {
    const [rows] = await db.query("SHOW DATABASES");
    res.json(rows);
  } catch (error) {
    res.status(500).json(error);
  }
}