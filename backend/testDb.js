
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import { pool } from "./src/config/db.js";

try {
  const result = await pool.query("SELECT NOW()");
  console.log("Neon connected:", result.rows[0]);
} catch (error) {
  console.error("Neon connection failed:", error);
} finally {
  await pool.end();
}
