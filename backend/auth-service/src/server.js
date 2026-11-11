import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4001;

// Health check route
app.get("/api/auth/health", (req, res) => {
  res.status(200).json({
    service: "auth-service is running succesfully👨🏼‍💻",
    status: "UP ✅",
    port: PORT,
  });
});

app.listen(PORT, () => {
  console.log(`Server of Auth-Service running on PORT: ${PORT}`);
});

export default app;
