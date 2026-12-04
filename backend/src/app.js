import express from 'express'
import { pool } from './config/db.js'
import 'dotenv/config'
import authrouter from "./routes/authRoute.js"
const app=express()
app.use(express.json())

app.get("/",async (req,res)=>{
       res.send("Hello World")
})
app.use("/api/auth/",authrouter)
export default app