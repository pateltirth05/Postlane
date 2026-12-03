import dotenv from 'dotenv'
dotenv.config()
import pg from "pg"
 const {Pool} =pg
console.log('URL exists:', Boolean(process.env.DATABASE_URL));

 export const pool=new Pool({
    connectionString:process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: false }, 
     
 })

 pool.on("error",(error)=>{
    console.error("Unexpected database error",error)
 })
