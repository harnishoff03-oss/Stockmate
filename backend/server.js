const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
require("dotenv").config();

const app = express();
// MongoDB Connection

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
// Routes
// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to StockMate Inventory Management System",
        status: "Backend running successfully"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "StockMate API is working"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`StockMate Server running on port ${PORT}`);
});