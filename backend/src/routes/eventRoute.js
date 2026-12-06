import express from "express"
import { apikeyMiddleware } from "../middleware/apiMiddleware.js"
import { createEvent } from "../controller/eventController.js"

const router=express.Router()

router.post("/",apikeyMiddleware,createEvent)

export default router