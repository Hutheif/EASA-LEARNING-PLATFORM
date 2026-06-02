import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.NODE_PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "skyla-api-node",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Skyla Node.js API running on port ${PORT}`);
});
