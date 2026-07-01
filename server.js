const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

/* =========================
   MIDDLEWARES
========================= */

// ✅ CORS must be BEFORE routes
app.use(cors({
  origin: "http://localhost:5173", // React (Vite)
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

/* =========================
   ROUTES
========================= */

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/api/products", productRoutes);

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});