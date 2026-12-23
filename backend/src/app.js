import express from 'express'
import { pool } from './config/db.js'
import 'dotenv/config'
import authrouter from "./routes/authRoute.js"
import { protect } from './middleware/authMiddleware.js'
import { apiKey } from './controller/apiKeyController.js'
import { apikeyMiddleware } from './middleware/apiMiddleware.js'
import eventRoutes from "./routes/eventRoute.js"
import endpointRoutes from "./routes/endPointRoute.js";
import cors from "cors"
const app=express()
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json())

app.get("/",async (req,res)=>{
       res.send("Hello World")
})
app.use("/api/auth/",authrouter)
app.post("/api/keys",protect,apiKey)
app.get("/testapikey", apikeyMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "API key verified",
    userId: req.user.id
  });
});

app.use("/api/endpoints", endpointRoutes);
app.use("/api/events",eventRoutes)
export default app