require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// AUTHENTICATION ROUTES
app.use("/api/auth", authRoutes);

// PRODUCT ROUTES
app.use("/api/products", productRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to StockMate Inventory Management System",
    status: "Backend running successfully"
  });
});

// HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "StockMate API is working"
  });
});

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`StockMate Server running on port ${PORT}`);
});