import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB local connection
mongoose.connect("mongodb://127.0.0.1:27017/shopifyForm", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

// ✅ Schema
const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
});
const User = mongoose.model("User", UserSchema);

// ✅ API: Save user
app.post("/api/save-user", async (req, res) => {
  console.log("📩 Form Data:", req.body);
  try {
    const { username, email } = req.body;
    const user = new User({ username, email });
    await user.save();
    res.json({ message: "User saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving user", error: err.message });
  }
});

// ✅ API: Get all users
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ✅ Server run
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
