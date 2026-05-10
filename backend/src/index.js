import express from 'express';
import authRoutes from './routes/auth.route.js';
import dotenv from 'dotenv';
import connectDB from './lib/db.js';
import cookieParser from 'cookie-parser';
import messageRoutes from './routes/message.route.js';
import cors from 'cors';

dotenv.config();

import { app, server } from "./lib/socket.js";

const BASE_PORT = parseInt(process.env.PORT) || 5001;

app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// Try ports starting from BASE_PORT, increment until one is free
const startServer = (port) => {
  server.listen(port)
    .on("listening", () => {
      console.log(`Server is running on port ${port}`);
      if (port !== BASE_PORT) {
        console.log(`⚠️  Port ${BASE_PORT} was busy — using port ${port} instead`);
      }
      connectDB();
    })
    .on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.log(`Port ${port} is in use, trying port ${port + 1}...`);
        server.close();
        startServer(port + 1);
      } else {
        console.error("Server error:", err);
        process.exit(1);
      }
    });
};

startServer(BASE_PORT);

// Graceful shutdown — releases the port before nodemon restarts
const shutdown = () => {
  server.close(() => {
    console.log("Server closed gracefully");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
