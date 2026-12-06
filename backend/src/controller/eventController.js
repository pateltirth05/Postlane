import { pool } from "../config/db.js"

export const createEvent=async(req,res)=>{
    const {event,data}=req.body
    const customerId=req.user.id 
    try {
        if( typeof event !== "string" ||
  !event.trim() ||
  data === undefined ||
  data === null ||
  typeof data !== "object")
        {
            return res.status(400).json({success:false,message:"All Fields are Required"})
     
        }
        const query="INSERT INTO events(user_id,event_type,payload) VALUES ($1,$2,$3) RETURNING id,user_id,event_type,payload,created_at"
        const result=await pool.query(query,[customerId,event,data])
        return res.status(201).json({success:true,message:"Event Created",data:result.rows[0]})
    } catch (error) {
        console.error(error.message)
        return res.status(500).json({success:false,message:"Internal Server Error"})

    }
}