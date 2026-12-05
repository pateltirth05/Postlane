import express from "express"
import { login, register } from "../controller/authController.js"
import { protect } from "../middleware/authMiddleware.js"
import { apiKey } from "../controller/apiKeyController.js"

const router=express.Router()

router.post("/register",register)
router.post("/login",login)
router.get("/profile",protect,(req,res)=>{
    res.status(200).json({
        success:true,
        user:res.user
    })
})

export default router