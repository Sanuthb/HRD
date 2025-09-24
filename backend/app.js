import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import videoRoutes from "./routes/videoRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/videos", videoRoutes);
app.use("/api/admin", adminRoutes);

export default app;
