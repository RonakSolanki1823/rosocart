const Product = require("../models/Product");

// ================= GET PRODUCTS =================
const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// ================= CREATE PRODUCT =================
const createProduct = async (req, res) => {
  const { name, price, description, countInStock } = req.body;

  const product = new Product({
    name,
    price,
    description,
    countInStock,
    image,
    category,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// ================= UPDATE PRODUCT =================
const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    product.countInStock = req.body.countInStock || product.countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

// ================= DELETE PRODUCT =================
const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: "Product removed" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

module.exports = {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};