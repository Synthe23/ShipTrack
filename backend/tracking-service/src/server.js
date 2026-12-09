import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/tracking.routes.js";

const app = express();

app.use(express.json());
dotenv.config();
app.use(cors());

// PORT NUMBER
const PORT = process.env.PORT || 4004;

// HEALTH ROUTE
app.get("/api/tracking/health", (req, res) => {
  res.status(200).json({
    service: "tracking-service is running succesfully!",
    status: "UP ✅",
    port: PORT,
    statusCode: res.statusCode,
    time: Date.UTC,
  });
});

// ROUTES
app.use("/api/tracking/", router);

// START SERVER
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server of tracking-service running on the PORT: ${PORT}`);
    });
  } catch (error) {
    console.log("Error: ", error.message);
    process.exit(1);
  }
};

startServer();

export default app;
