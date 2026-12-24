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
export const getAllendpoint=async(req,res)=>{
    try {
        const userId=req.user.id

        const result=await pool.query("SELECT id,name,url,enabled,created_at from endpoints where user_id=$1 ORDER BY created_at DESC",[userId])
        res.status(200).json({success:true,message:"Feched Successfully",data:result.rows})
    } catch (error) {
         console.error( error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
    }
}

export const updateEndpoint = async (req, res) => {
  const { name, url, enabled } = req.body;
  const { id } = req.params;
  const customerId = req.user.id;

  try {
    if (
      name === undefined &&
      url === undefined &&
      enabled === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required"
      });
    }

    const query = `
      UPDATE endpoints
      SET
        name = COALESCE($1, name),
        url = COALESCE($2, url),
        enabled = COALESCE($3, enabled)
      WHERE id = $4 AND user_id = $5
      RETURNING id, name, url, enabled, created_at
    `;

    const result = await pool.query(query, [
      name ?? null,
      url ?? null,
      enabled ?? null,
      id,
      customerId
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Endpoint not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Record Updated",
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


export const deleteEndpoint=async(req,res)=>{
    const {id}=req.params
    const customerId=req.user.id
    try {
        const query="DELETE FROM endpoints WHERE id=$1 AND user_id=$2 RETURNING id"
        const result=await pool.query(query,[id,customerId])
        if(result.rowCount===0)
        {
  return res.status(404).json({ success: false, message: "Endpoint not found" });
}
return res.status(200).json({success:true,message:"Record Deleted",data:result.rows[0]})
    } catch (error) {
         console.error( error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
    }
}