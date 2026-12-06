import {Queue} from "bullmq"
import {redis} from "../config/redis.js"


export const deliveryQueue=new Queue("webhook-delivery",{
    connection:redis
})