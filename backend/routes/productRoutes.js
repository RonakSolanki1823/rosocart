const express = require("express");
const router = express.Router();

const { 
  getProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");

// GET all products
router.get("/", getProducts);

// CREATE product (protected)
router.post("/", protect, createProduct);

// UPDATE product
router.put("/:id", protect, updateProduct);

// DELETE product
router.delete("/:id", protect, deleteProduct);

module.exports = router;