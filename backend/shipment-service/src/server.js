import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

const app = express();

app.use(cors());
app.use(express.json());
dotenv.config();

const PORT = 4003 || process.env.PORT;

app.get("/api/shipment/health", (req, res) => {
  res.status(200).json({
    service: "shipment-service is running successfully ✅",
    status: "UP ✅",
    port: PORT,
    statusCode: res.statusCode,
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server of Shipment-Service is running on the ${PORT}🏃‍♀️`);
    });
  } catch (error) {
    console.log("Error: ", error.message);
    process.exit(1);
  }
};

startServer();

export default app;