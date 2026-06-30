const Cart = require("../models/Cart");

// ➕ ADD TO CART (FIXED)
const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    // 🔥 check if product already exists
    const exist = await Cart.findOne({
      user: req.user._id,
      product: productId,
    });

    if (exist) {
      exist.qty += qty;
      const updated = await exist.save();
      return res.json(updated);
    }

    const cartItem = new Cart({
      user: req.user._id,
      product: productId,
      qty,
    });

    const createdItem = await cartItem.save();
    res.status(201).json(createdItem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📦 GET CART
const getCart = async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.user._id }).populate("product");
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ REMOVE ITEM
const removeFromCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 UPDATE QTY (NEW)
const updateCartQty = async (req, res) => {
  try {
    const { qty } = req.body;

    const item = await Cart.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    item.qty = qty;

    const updated = await item.save();
    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQty,
};