import { db } from "../../../lib/db";

export default async function handler(req,res){
  if(req.method==="GET"){
    const [rows] = await db.query("SELECT * FROM workflows");
    return res.json(rows);
  }

  if(req.method==="POST"){
    const { name } = req.body;
    if(!name) return res.status(400).json({ error:"Name required" });

    await db.query("INSERT INTO workflows (name,status) VALUES (?,?)",[name,"stopped"]);
    return res.json({ message:"Workflow added" });
  }

  if(req.method==="PUT"){
    const { id, name } = req.body;
    if(!id || !name) return res.status(400).json({ error:"ID and Name required" });

    await db.query("UPDATE workflows SET name=? WHERE id=?",[name,id]);
    return res.json({ message:"Workflow updated" });
  }

  if(req.method==="DELETE"){
    const { id } = req.query;
    if(!id) return res.status(400).json({ error:"ID required" });

    await db.query("DELETE FROM workflows WHERE id=?",[id]);
    return res.json({ message:"Workflow deleted" });
  }
}