import express from "express";
import cors from "cors";
import dotenv from "dotenv";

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
        time: Date.UTC
    });
});

// START SERVER
