import express from "express"
import { apikeyMiddleware } from "../middleware/apiMiddleware.js"
import { endPoint } from "../controller/endpointController.js"

const router=express.Router()

router.post("/",apikeyMiddleware,endPoint)


export default router