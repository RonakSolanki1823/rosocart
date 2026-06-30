const Order = require("../models/Order");
const Cart = require("../models/Cart");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.user._id }).populate("product");

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = cartItems.map((item) => ({
      product: item.product._id,
      qty: item.qty,
    }));

    const totalPrice = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.qty,
      0
    );

    const order = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
    });

    const createdOrder = await order.save();

    // Clear cart
    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json(createdOrder);

  } catch (error) {
    console.error("ORDER ERROR:", error); // 🔥 debug
    res.status(500).json({ message: error.message });
  }
};

// GET USER ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("orderItems.product");

    res.json(orders);

  } catch (error) {
    console.error("GET ORDER ERROR:", error); // 🔥 debug
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders };