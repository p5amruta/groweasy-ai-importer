require("dotenv").config();
const express = require("express");
const cors = require("cors");
const uploadRoutes = require("./routes/uploadRoutes");

console.log(process.env.GROQ_API_KEY ? "✅ API Key Loaded" : "❌ API Key Missing");

const app = express();

app.use(cors());
app.use("/api", uploadRoutes);
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "GrowEasy AI Backend Running 🚀",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});