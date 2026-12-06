
import { pool } from "../config/db.js";
import { Worker } from "bullmq";
import {redis} from "../config/redis.js"
const worker=new Worker(
    "webhook-delivery",
    async(job)=>{
        const {deliveryId}=job.data

        const result=await pool.query(
            `SELECT d.id,d.attempts,e.event_type,e.payload,ep.url FROM deliveries d JOIN events e ON e.id=d.event_id JOIN endpoints ep ON ep.id=d.endpoint_id WHERE d.id=$1`,[deliveryId]
        );

        if(result.rows.length===0)
        {
            throw new Error("Delivery record not found")
        }
         const delivery=result.rows[0]
         const attemptNumber=delivery.attempts+1

         await pool.query(`UPDATE deliveries SET status='processing',attempts=$1,updated_at=NOW() WHERE id=$2`,[attemptNumber,deliveryId])

         const startTime=Date.now()
         try {
            const response=await fetch(delivery.url,{
                method:"POST",
                headers:{
                    "Content-type":"application/json"
                },
                body:JSON.stringify({
                    event:delivery.event_type,
                    data:delivery.payload
                }),
                signal:AbortSignal.timeout(10000)
            })
            const responseTime=Date.now()-startTime;
            if(!response.ok)
            {
                  throw new Error(`Destination returned HTTP ${response.status}`);
            }
            await pool.query(
                `INSERT INTO delivery_attempts (delivery_id,attempt_number,status_code,response_time_ms) VALUES ($1,$2,$3,$4)`,[deliveryId,attemptNumber,response.status,responseTime]

            )
             await pool.query(
        `UPDATE deliveries
         SET status = 'success', updated_at = NOW()
         WHERE id = $1`,
        [deliveryId]
      );

      console.log(`Delivery ${deliveryId} successful`)
         } catch (error) {
            const responseTime=Date.now()-startTime
 await pool.query(
        `INSERT INTO delivery_attempts
          (delivery_id, attempt_number, response_time_ms, error)
         VALUES ($1, $2, $3, $4)`,
        [deliveryId, attemptNumber, responseTime, error.message]
      );

      // Check whether BullMQ has more retries
      const maxAttempts = job.opts.attempts || 1;
      const isFinalAttempt = job.attemptsMade + 1 >= maxAttempts;

      await pool.query(
        `UPDATE deliveries
         SET status = $1, updated_at = NOW()
         WHERE id = $2`,
        [isFinalAttempt ? "failed" : "pending", deliveryId]
      );

      // Let BullMQ retry this job
      throw error;
    }
  },

  {
    connection: redis,
    concurrency: 5
  }

         
    
)

worker.on("completed",(job)=>{
    console.log(`Job ${job.id} completed`)
})
worker.on("failed", (job, error) => {
  console.error(`Job ${job?.id} failed:`, error);
  console.error("Underlying cause:", error.cause);
});
worker.on("error", (error) => {
  console.error("Worker error:", error.message);
});

console.log("Postlane delivery worker started");