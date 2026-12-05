import crypto from 'crypto'
import { pool } from '../config/db.js';
export const endPoint=async(req,res)=>{
    const {name,url}=req.body
    try {
        if(!name || !url)
        {
            return res.status(400).json({status:false,message:"All feilds are required"})
        }
        if(!URL.canParse(url))
        {
             return res.status(400).json({ status: false, message: "Invalid URL format" });
    
        }
        const webhook=crypto.randomBytes(32).toString('hex')
        const customer_id=req.user.id
        const result=await pool.query("INSERT INTO endpoints (user_id,name,url,secret) VALUES ($1,$2,$3,$4) RETURNING id,user_id,name,url,secret,enabled,created_at",[customer_id,name,url,webhook])

        res.status(201).json({success:true,message:"Webhook Created",data:result.rows[0]})
    } catch (error) {
        console.error( error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
    }
}