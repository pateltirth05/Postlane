
import express from "express"
const app = express();

app.use(express.json());

app.post("/webhook", (req, res) => {
  console.log("Webhook received!");
  console.log(req.body);

  return res.status(200).json({
    success: true,
    message: "Webhook received successfully"
  });
});

app.listen(3000, () => {
  console.log("Test receiver running on port 3000");
});
