const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

const VALID_STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];

// @desc    Place a new order from the logged-in customer's cart
// @route   POST /api/orders
// @access  Private
const placeOrder = async (req, res) => {
  try {
    const { shippingAddress = "" } = req.body;

    // 1. Load customer's cart with live product details
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty. Add products before placing an order.",
      });
    }

    // Filter out any deleted products
    const validCartItems = cart.items.filter((item) => item.product !== null);
    if (validCartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid products found in your cart.",
      });
    }

    // 2. Verify stock availability for ALL items BEFORE confirming the order
    let totalAmount = 0;
    const orderItems = [];

    for (const item of validCartItems) {
      const product = item.product;

      if (item.quantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.name}". Only ${product.stock} left.`,
        });
      }

      // Calculate total on the backend using real product price from MongoDB
      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: item.quantity,
      });
    }

    // 3. Reduce available stock for each purchased product
    for (const item of validCartItems) {
      const product = item.product;
      product.stock -= item.quantity;
      await product.save();
    }

    // 4. Create and save the order with default status "Processing"
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      status: "Processing",
      shippingAddress: shippingAddress.trim(),
    });

    // 5. Clear the customer's cart after order confirmation
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    console.error("Place Order Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while placing order.",
    });
  }
};

// @desc    Get orders belonging to the logged-in customer
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get My Orders Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching your orders.",
    });
  }
};

// @desc    Get all customer orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get All Orders Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching all orders.",
    });
  }
};

// @desc    Update order status (Admin only)
// @route   PATCH /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${VALID_STATUSES.join(", ")}`,
      });
    }

    const order = await Order.findById(id).populate("user", "name email");
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    // Restore product stock if an active order is cancelled
    if (order.status !== "Cancelled" && status === "Cancelled") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    order.status = status;
    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to "${status}".`,
      order,
    });
  } catch (error) {
    console.error("Update Order Status Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while updating order status.",
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
