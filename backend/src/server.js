import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import dotenv from 'dotenv'
import app from './app.js'
dotenv.config()
import { redis } from './config/redis.js'
import { pool } from './config/db.js';
const PORT=process.env.PORT ||5000
// const testDatabase = async () => {
//   try {
//     const result = await pool.query(`
//       SELECT
//         NOW() AS current_time,
//         current_database() AS database_name
//     `);

//     console.log("PostgreSQL connected successfully");
//     console.log("Database response:", result.rows[0]);

//   } catch (error) {
//     console.error("PostgreSQL connection failed:", error.message);

//   } finally {
//     await pool.end();
//   }
// };

// testDatabase();
app.listen(PORT,()=>{
    console.log(`Server is working on port ${PORT}`)
})
// const testRedis=async()=>{
//     try {
//         const result=await redis.ping()
//         console.log("Redis response",result)
//     } catch (error) {
//           console.error("Redis connection failed:", error.message);
//     }
// }
// testRedis()

