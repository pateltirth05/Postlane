import express from "express"
import { apikeyMiddleware } from "../middleware/apiMiddleware.js"
import { endPoint, getAllendpoint, updateEndpoint,  } from "../controller/endpointController.js"

const router=express.Router()

router.post("/",apikeyMiddleware,endPoint)
router.get("/",apikeyMiddleware,getAllendpoint)
router.put("/:id",apikeyMiddleware,updateEndpoint)
export default router