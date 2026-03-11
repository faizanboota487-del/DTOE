import { db } from "../../../lib/db";

export default async function handler(req,res){

  const { id } = req.query;

  const [rows] = await db.query(
    "SELECT * FROM workflows WHERE id=?",
    [id]
  );

  res.json(rows[0]);

}