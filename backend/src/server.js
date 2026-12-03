import dotenv from 'dotenv'
import app from './app.js'
dotenv.config()
import { redis } from './config/redis.js'

const PORT=process.env.PORT ||5000

app.listen(PORT,()=>{
    console.log(`Server is working on port ${PORT}`)
})
const testRedis=async()=>{
    try {
        const result=await redis.ping()
        console.log("Redis response",result)
    } catch (error) {
          console.error("Redis connection failed:", error.message);
    }
}
testRedis()

