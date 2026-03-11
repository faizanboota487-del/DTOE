import { db } from "../../../lib/db";
import { v4 as uuid } from "uuid";

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { name, status } = req.body;

    const id = uuid();

    await db.query(
      "INSERT INTO workflows (id, name, status) VALUES (?, ?, ?)",
      [id, name, status]
    );

    res.status(200).json({ message: "Workflow created" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Database error" });
  }
}