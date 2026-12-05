import {pool} from '../config/db.js'

import crypto from 'crypto'

export const apiKey=async(req,res)=>{
    const randomString=crypto.randomBytes(32).toString("hex")
    const apikey=`pl_live_${randomString}`
    const keyPrefix=apikey.slice(0,16)
    const keyHash=crypto.createHash("sha256").update(apikey).digest("hex")
    const userId=req.user.id
    try {
        const result=await pool.query("INSERT INTO api_keys(user_id,key_hash,key_prefix) VALUES ($1,$2,$3) RETURNING id,user_id,key_prefix,created_at",[userId,keyHash,keyPrefix])
        res.status(201).json({success:true,message:"API key generated successfully. Save it securely; it will not be shown again.",data: {
    ...result.rows[0],
    apiKey: apikey
}})
    } catch (error) {
         console.error( error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
    }
}