import express from 'express'
import { pool } from './config/db.js'
import 'dotenv/config'
const app=express()
app.use(express.json())

app.get("/",async (req,res)=>{
        const result = await pool.query(`
      SELECT
        NOW() AS current_time,
        current_database() AS database_name
    `);

  res.json(result.rows[0]);
})
export default app