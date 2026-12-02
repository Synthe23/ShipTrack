import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { shipmentRouter } from "./routes/shipment.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
dotenv.config();

const PORT = 4003 || process.env.PORT;

// HEALTH ROUTE
app.get("/api/shipment/health", (req, res) => {
  res.status(200).json({
    service: "shipment-service is running successfully ✅",
    status: "UP ✅",
    port: PORT,
    statusCode: res.statusCode,
  });
});

// ROUTES
app.use("/api/shipment", shipmentRouter);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Shipment-Service is running on the ${PORT}🏃‍♀️`);
    });
  } catch (error) {
    console.log("Error: ", error.message);
    process.exit(1);
  }
};

startServer();

export default app;
