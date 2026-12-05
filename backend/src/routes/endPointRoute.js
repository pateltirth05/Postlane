import express from "express"
import { apikeyMiddleware } from "../middleware/apiMiddleware"
import { endPoint } from "../controller/endpointController"

const router=express.Router()

router.post("/",apikeyMiddleware,endPoint)


export default router