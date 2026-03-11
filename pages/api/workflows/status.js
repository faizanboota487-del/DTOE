import { db } from "../../../lib/db";

export default async function handler(req,res){

const {id,status} = req.body;

await db.query(
"UPDATE workflows SET status=? WHERE id=?",
[status,id]
);

res.json({message:"status updated"});

}