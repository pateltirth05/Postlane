import crypto from "crypto"
import { pool } from "../config/db.js"
export const apikeyMiddleware=async(req,res,next)=>{
   try {
       const apiHeader=req.headers.authorization

       if(!apiHeader || !apiHeader.startsWith("Bearer "))
       {
        return res.status(401).json({success:false,message:"Unauthorized"})
       }
       const headerapi=apiHeader.split(" ")[1]

       const hashedapi=crypto.createHash("sha256").update(headerapi).digest("hex")

       const result=await pool.query("SELECT user_id from api_keys WHERE key_hash=$1",[hashedapi])

       if(result.rows.length===0)
       {
        return res.status(401).json({success:false,message:"Unauthorized"})
       }

       req.user={
        id:result.rows[0].user_id
       }
       next()
   } catch (error) {
     return res.status(401).json({
      success: false,
      message: "Internal Server Error"
    });
    
   }
}