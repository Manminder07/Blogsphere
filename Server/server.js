const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const { errorHandler, notFound } = require("./middleware/errorMiddleware");

//Connect database
connectDB();

//Initialize express
const app = express();

//Middlewares
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use(morgan("dev"));

//Route 1:  Health Check
app.get("/api/v1/health", (req, res) => {
  const dbState = ["disconnected", "connected", "connectng", "disconnecting"];
  res.status(200).json({
    success: true,
    message: "Blogsphere API is running",
    data: {
      uptime: Math.floor(process.uptime()),
      database: dbState[mongoose.connection.readystate] || "unknown",
    },
  });
});

// Fallback Middleware
