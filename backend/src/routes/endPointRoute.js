import express from "express"

import { deleteEndpoint, endPoint, getAllendpoint, updateEndpoint,  } from "../controller/endpointController.js"
import { protect } from "../middleware/authMiddleware.js"

const router=express.Router()

router.post("/",protect,endPoint)
router.get("/",protect,getAllendpoint)
router.put("/:id",protect,updateEndpoint)
router.delete("/:id",protect,deleteEndpoint)
export default router