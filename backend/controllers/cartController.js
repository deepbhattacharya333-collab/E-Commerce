const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Helper: Populate cart products and calculate subtotals & total on the SERVER
// Never trust prices or totals sent by the frontend!
const buildCartResponse = async (cart) => {
  await cart.populate("items.product", "name price imageUrl stock category");

  // Remove any items whose product was deleted by an admin
  const validItems = cart.items.filter((item) => item.product !== null);
  if (validItems.length !== cart.items.length) {
    cart.items = validItems;
    await cart.save();
  }

  let totalAmount = 0;
  let totalItems = 0;

  const formattedItems = validItems.map((item) => {
    const subtotal = item.product.price * item.quantity;
    totalAmount += subtotal;
    totalItems += item.quantity;

    return {
      product: item.product,
      quantity: item.quantity,
      price: item.product.price,
      subtotal,
    };
  });

  return {
    items: formattedItems,
    totalItems,
    totalAmount,
  };
};

// @desc    Get the logged-in customer's shopping cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: {
          items: [],
          totalItems: 0,
          totalAmount: 0,
        },
      });
    }

    const formattedCart = await buildCartResponse(cart);

    res.status(200).json({
      success: true,
      cart: formattedCart,
    });
  } catch (error) {
    console.error("Get Cart Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching cart.",
    });
  }
};

// @desc    Add a product to cart (or increase quantity if already in cart)
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const qty = Number(quantity);

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Valid productId is required.",
      });
    }

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1.",
      });
    }

    // 1. Fetch product from database to check real stock
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (product.stock === 0) {
      return res.status(400).json({
        success: false,
        message: "This product is currently out of stock.",
      });
    }

    // 2. Find existing cart or create a new one for this user
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // 3. Check if product is already in the cart
    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      const updatedQty = cart.items[itemIndex].quantity + qty;

      // Prevent adding more than available stock
      if (updatedQty > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Cannot add more. Only ${product.stock} left in stock.`,
        });
      }

      cart.items[itemIndex].quantity = updatedQty;
    } else {
      if (qty > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} left in stock.`,
        });
      }

      cart.items.push({ product: productId, quantity: qty });
    }

    await cart.save();
    const formattedCart = await buildCartResponse(cart);

    res.status(200).json({
      success: true,
      message: "Product added to cart!",
      cart: formattedCart,
    });
  } catch (error) {
    console.error("Add To Cart Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while adding to cart.",
    });
  }
};

// @desc    Update quantity of a product in cart
// @route   PUT /api/cart/:productId
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const qty = Number(req.body.quantity);

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    if (!Number.isInteger(qty)) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a whole number.",
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found.",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product is not in your cart.",
      });
    }

    // If quantity is 0 or less, remove the item from the cart
    if (qty <= 0) {
      cart.items.splice(itemIndex, 1);
      await cart.save();
      const formattedCart = await buildCartResponse(cart);

      return res.status(200).json({
        success: true,
        message: "Item removed from cart.",
        cart: formattedCart,
      });
    }

    // Verify stock before updating quantity
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (qty > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} left in stock.`,
      });
    }

    cart.items[itemIndex].quantity = qty;
    await cart.save();

    const formattedCart = await buildCartResponse(cart);

    res.status(200).json({
      success: true,
      message: "Cart updated!",
      cart: formattedCart,
    });
  } catch (error) {
    console.error("Update Cart Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while updating cart.",
    });
  }
};

// @desc    Remove a product from the cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found.",
      });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    if (cart.items.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart.",
      });
    }

    await cart.save();
    const formattedCart = await buildCartResponse(cart);

    res.status(200).json({
      success: true,
      message: "Product removed from cart!",
      cart: formattedCart,
    });
  } catch (error) {
    console.error("Remove From Cart Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while removing item from cart.",
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
};
