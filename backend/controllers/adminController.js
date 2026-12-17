const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// @desc    Get summary statistics, recent orders, and inventory alerts for Admin Dashboard
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getAdminDashboard = async (req, res) => {
  try {
    // 1. Count totals for KPI cards
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const processingOrders = await Order.countDocuments({
      status: "Processing",
    });

    // 2. Calculate total revenue from non-cancelled orders
    const activeOrders = await Order.find({ status: { $ne: "Cancelled" } }).select(
      "totalAmount"
    );
    const totalRevenue = activeOrders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    // 3. Fetch 5 most recent orders with customer details
    const recentOrders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    // 4. Fetch low-stock products (stock <= 15) for Inventory Alerts
    const lowStockProducts = await Product.find({ stock: { $lte: 15 } })
      .sort({ stock: 1 })
      .limit(6);

    const inventoryAlerts = lowStockProducts.map((product) => ({
      _id: product._id,
      name: product.name,
      category: product.category,
      stock: product.stock,
      level: product.stock <= 5 ? "Low" : "Medium",
    }));

    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalCustomers,
        processingOrders,
        totalRevenue,
      },
      recentOrders,
      inventoryAlerts,
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while loading admin dashboard.",
    });
  }
};

module.exports = { getAdminDashboard };
