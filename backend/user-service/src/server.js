import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import config from "./config/index.js";
import cors from "cors";
import router from "./routes/user.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = config.port || 4002;
console.log("PORT number: ", config.port);

// HEALTH route
app.get("/api/users/health", (req, res) => {
  res.status(200).json({
    service: "user-service is running successfully ✅",
    status: "UP ✅",
    port: PORT,
    statusCode: res.statusCode,
  });
});

// ROUTES
app.use("/api/users", router);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server of User-Service running on ${PORT}`);
    });
  } catch (error) {
    console.log("Error: ", error.message);
    process.exit(1);
  }
};

startServer();

export default app;
