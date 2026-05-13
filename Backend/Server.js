import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import path from "path";

dotenv.config();
const app = express();
const __dirname = path.resolve();

app.use(cors({
     origin: "http://localhost:5173",
     methods: ["GET", "POST"],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Static folder for images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/users", userRoutes);

mongoose.connect(process.env.MONGODB_URI)
     .then(() => console.log("✅ MongoDB connected"))
     .catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(process.env.PORT, () => {
     console.log(`Server running on port ${process.env.PORT}`);
});
