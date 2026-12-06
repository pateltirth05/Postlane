import { pool } from "../config/db.js"
import { deliveryQueue } from "../queues/deliveryQueue.js"

export const createEvent=async(req,res)=>{
    const {event,data}=req.body
    const customerId=req.user.id 
    try {
        if( typeof event !== "string" ||
  !event.trim() ||
  data === undefined ||
  data === null ||
  typeof data !== "object")
        {
            return res.status(400).json({success:false,message:"All Fields are Required"})
     
        }
        const query="INSERT INTO events(user_id,event_type,payload) VALUES ($1,$2,$3) RETURNING id,user_id,event_type,payload,created_at"
        const result=await pool.query(query,[customerId,event,data])

        const savedevent=result.rows[0]

        const endpointQuery=`SELECT id FROM endpoints WHERE user_id=$1 AND enabled=TRUE`;
        const endpointresult=await pool.query(endpointQuery,[customerId])

        // for(const endpoint of endpointresult.rows)
        // {
        //     await deliveryQueue.add("deliver-webhook",{
        //         eventId:savedevent.id,
        //         endpointId:endpoint.id
        //     })
        // }

for (const endpoint of endpointresult.rows) {

  // STEP A: Create a delivery record in PostgreSQL
  const deliveryResult = await pool.query(
    `INSERT INTO deliveries (event_id, endpoint_id, status)
     VALUES ($1, $2, 'pending')
     RETURNING id`,
    [savedevent.id, endpoint.id]
  );

  // Get the newly created delivery ID
  const deliveryId = deliveryResult.rows[0].id;

  // STEP B: Add a job to BullMQ
  await deliveryQueue.add("deliver-webhook", {
    deliveryId: deliveryId
  }, {
    attempts: 5,
    backoff: {
      type: "exponential",
      delay: 2000
    }
  });

}

        return res.status(202).json({success:true,message:"Event accedpted for delivery",data:{eventId:savedevent.id,event:savedevent.event_type,totalEndpoints:endpointresult.rows.length}})


    } catch (error) {
        console.error(error.message)
        return res.status(500).json({success:false,message:"Internal Server Error"})

    }
}