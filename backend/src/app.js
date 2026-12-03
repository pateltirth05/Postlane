import express from 'express'
import { pool } from './config/db.js'
import 'dotenv/config'
const app=express()
app.use(express.json())

app.get("/",async (req,res)=>{
       res.send("Hello World")
})
export default app