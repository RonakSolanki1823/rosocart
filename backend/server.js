const express = require("express");
require("dotenv").config({ path: __dirname + "/.env" });

const cors = require("cors");
const connectDB = require("./config/db");

// Connect DB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// Products
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

//cart
const cartRoutes = require("./routes/cartRoutes");
app.use("/api/cart", cartRoutes);

//order
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});