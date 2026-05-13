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
     origin: "*",
     methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ ADD THIS
app.get("/", (req, res) => {
     res.send("Backend running successfully 🚀");
});

app.use("/api/users", userRoutes);

mongoose.connect(process.env.MONGODB_URI)
     .then(() => console.log("MongoDB connected"))
     .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
     console.log(`Server running on ${PORT}`);
});