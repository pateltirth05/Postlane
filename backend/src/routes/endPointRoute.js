import express from "express"
import { apikeyMiddleware } from "../middleware/apiMiddleware.js"
import { endPoint, getAllendpoint,  } from "../controller/endpointController.js"

const router=express.Router()

router.post("/",apikeyMiddleware,endPoint)
router.get("/",apikeyMiddleware,getAllendpoint)

export default router