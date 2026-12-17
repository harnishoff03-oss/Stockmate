const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

// GET ALL PRODUCTS - PUBLIC ACCESS
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.json(products);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// ADD PRODUCT - ADMIN ONLY
router.post("/", authMiddleware, async (req, res) => {
  try {
    const product = new Product(req.body);

    const saved = await product.save();

    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

// UPDATE PRODUCT - ADMIN ONLY
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(updated);

  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

// DELETE PRODUCT - ADMIN ONLY
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;