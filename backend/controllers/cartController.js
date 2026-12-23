const CartItem = require("../models/CartItem");
const Product = require("../models/Product");

// GET cart
const getCart = async (req, res, next) => {
  try {
    const cart = await CartItem.find().populate("product");
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// ADD product to cart
const addToCart = async (req, res, next) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let item = await CartItem.findOne({ product: productId });

    if (item) {
      if (item.qty >= product.stock) {
        return res.status(400).json({ message:`Only ${product.stock} in stock`});
      }
      item.qty += 1;
      await item.save();
    } else {
      if (product.stock < 1) {
        return res.status(400).json({ message: "Out of stock" });
      }
      item = await CartItem.create({ product: productId, qty: 1 });
    }

    res.status(200).json({ message: "Product added to cart", item });
  } catch (error) {
    next(error);
  }
};

// UPDATE cart quantity
const updateCart = async (req, res, next) => {
  try {
    const { qty } = req.body;
    const item = await CartItem.findOne({ product: req.params.productId });

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const product = await Product.findById(req.params.productId);

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    if (qty > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} in stock`});
    }

    item.qty = qty;
    await item.save();

    res.status(200).json({ message: "Cart updated", item });
  } catch (error) {
    next(error);
  }
};

// REMOVE from cart
const removeFromCart = async (req, res, next) => {
  try {
    const item = await CartItem.findOneAndDelete({
      product: req.params.productId
    });

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.status(200).json({ message: "Item removed from cart" });
  } catch (error) {
    next(error);
  }
};

// CHECKOUT
const checkout = async (req, res, next) => {
  try {
    const cart = await CartItem.find().populate("product");

    if (cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    for (const item of cart) {
      if (!item.product || item.qty > item.product.stock) {
        return res.status(400).json({
          message: "Insufficient stock. Checkout failed."
        });
      }
    }

    let total = 0;

    for (const item of cart) {
      total += item.product.price * item.qty;
      item.product.stock -= item.qty;
      await item.product.save();
    }

    await CartItem.deleteMany({});

    res.status(200).json({
      message: "Checkout successful",
      total
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  checkout
};