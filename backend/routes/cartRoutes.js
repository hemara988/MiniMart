const express = require("express");

const router = express.Router();

const {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  checkout
} = require("../controllers/cartController");

// Get cart items
router.get("/", getCart);

// Add item to cart
router.post("/", addToCart);

// Update quantity
router.put("/:productId", updateCart);

// Remove item
router.delete("/:productId", removeFromCart);

// Checkout
router.post("/checkout", checkout);

module.exports = router;