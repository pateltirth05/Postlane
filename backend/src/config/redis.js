import Redis from 'ioredis'
import 'dotenv/config'

export const redis=new Redis(process.env.REDIS_URL,{
    maxRetriesPerRequest:null
})

redis.on("connect",()=>{
    console.log("Redis connected successfully")
})
redis.on("error",(error)=>{
    console.error("Redis error",error.message)
})