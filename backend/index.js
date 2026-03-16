import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./src/lib/db.js";
import authRoutes from "./src/routes/auth.route.js";
import messageRoutes from "./src/routes/message.route.js";
import cookieParser from "cookie-parser";
import cors from "cors"
import { app,server } from "./src/lib/socket.js";
import uploadRoutes from "./src/routes/upload.route.js";

import groupRoutes from "./src/routes/group.routes.js";


dotenv.config();
// const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);



app.use("/api/auth", authRoutes);
app.use("/api/messages",messageRoutes)
app.use("/api/upload", uploadRoutes);
app.use("/api/groups", groupRoutes);

const startServer = async () => {
  try {
    await connectDB();
    console.log("MongoDB connected");

    server.listen(PORT, () => {
      console.log("Server running on port", PORT);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
