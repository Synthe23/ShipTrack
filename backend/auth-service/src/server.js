import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import router from "./routes/auth.routes.js";
import dotenv from "dotenv";

const app = express();

dotenv.config();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4001;

// Health check route
app.get("/api/auth/health", (req, res) => {
  res.status(200).json({
    service: "auth-service is running successfully ✅",
    status: "UP ✅",
    port: PORT,
    statusCode: res.statusCode,
  });
});

// Auth Routes
app.use("/api/auth", router);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server of Auth-Service running on ${PORT}`);
    });
  } catch (error) {
    console.log("Error: ", error.message);
    process.exit(1);
  }
};

startServer();

export default app;
