import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import cors from 'cors';

import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./db/connectDB.js";
import authRoutes from "./routes/authRoutes.js";
import noteRouter from "./routes/noteRoutes.js";
import pyqRouter from "./routes/pyqRoutes.js";
import notificationRouter from "./routes/notificationRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
  "http://10.90.20.230:4173",
  process.env.FRONTEND_URL,
]
  .filter(Boolean)
  .map((url) => url.replace(/\/$/, ""));
 

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      const cleanOrigin = origin.replace(/\/$/, "");

      if (
        allowedOrigins.includes(cleanOrigin) ||
        cleanOrigin.endsWith(".trycloudflare.com")
      ) {
        return callback(null, true);
      }

      console.log("Blocked CORS origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRouter);
app.use("/api/pyqs", pyqRouter);
app.use("/api/notifications", notificationRouter);


app.listen(PORT, () => {
    connectDB();
    console.log("Server is running on port :", PORT);
});