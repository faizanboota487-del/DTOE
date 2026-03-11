import { db } from "../../../lib/db";

export default async function handler(req, res) {

  if (req.method === "GET") {
    const [rows] = await db.query("SELECT * FROM workers");
    return res.json(rows);
  }

  if (req.method === "POST") {
    const { name } = req.body;

    await db.query(
      "INSERT INTO workers (name) VALUES (?)",
      [name]
    );

    return res.json({ message: "Worker Added" });
  }

  if (req.method === "PUT") {
    const { id, name } = req.body;

    await db.query(
      "UPDATE workers SET name=? WHERE id=?",
      [name, id]
    );

    return res.json({ message: "Worker Updated" });
  }

  if (req.method === "DELETE") {
    const { id } = req.query;

    await db.query(
      "DELETE FROM workers WHERE id=?",
      [id]
    );

    return res.json({ message: "Worker Deleted" });
  }
}