import express from "express";
import multer from "multer";
import User from "../models/User.js";
import fs from "fs";

const router = express.Router();

// ✅ Ensure uploads folder exists
if (!fs.existsSync("uploads")) {
     fs.mkdirSync("uploads");
     console.log("📁 Created uploads folder automatically");
}

// ✅ Multer setup
const storage = multer.diskStorage({
     destination: (req, file, cb) => cb(null, "uploads/"),
     filename: (req, file, cb) =>
          cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_")),
});
const upload = multer({ storage });





// ✅ POST — Save user
router.post("/", upload.single("image"), async (req, res) => {
     try {
          const { name, email, password, link } = req.body;
          const image = req.file ? `uploads/${req.file.filename}` : null;


          if (!name || !email || !password) {
               return res.status(400).json({ error: "Name, Email, and Password are required" });
          }

          const user = new User({ name, email, password, link, image });
          await user.save();

          res.json({ message: "✅ User saved successfully!" });
     } catch (err) {
          console.error("🔥 Error saving user:", err);
          res.status(500).json({ error: err.message });
     }
});





// ✅ POST — Search user by name & password
router.post("/search", async (req, res) => {
     try {
          const { name, password } = req.body;

          if (!name || !password) {
               return res.status(400).json({ message: "Name and password are required" });
          }

          const user = await User.findOne({
               name: { $regex: `^${name}$`, $options: "i" },
               password,
          });

          if (!user) {
               return res.status(404).json({ message: "Invalid name or password" });
          }

          res.json(user);
     } catch (err) {
          console.error("🔥 Error searching user:", err);
          res.status(500).json({ error: err.message });
     }
});


// ✅ Add this to userRoutes.js (bottom part)

// routes/userRoutes.js

router.get("/all", async (req, res) => {
     try {
          const adminKey = req.headers["x-admin-key"];
          if (adminKey !== "123789") {
               return res.status(403).json({ message: "Access denied" });
          }

          const users = await User.find({}, "name email image link");
          res.json({
               totalUsers: users.length,
               users
          });
     } catch (err) {
          res.status(500).json({ error: err.message });
     }
});


export default router;
