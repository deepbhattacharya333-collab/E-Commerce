const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("./config/db");

// Load environment variables from backend/.env into process.env
dotenv.config({ path: path.join(__dirname, ".env") });

// Connect to MongoDB Atlas
connectDB();

const app = express();

// Configure CORS so our React frontend (local Vite or deployed Vercel) can call this API
const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL ? process.env.CLIENT_URL.replace(/\/+$/, "") : "",
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like Postman, curl, or mobile apps)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Parse incoming JSON request bodies (e.g., req.body in POST/PUT requests)
app.use(express.json());

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Basic test routes to verify the server and database status
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the E-Commerce Backend API!",
    status: "OK",
  });
});

app.get("/api/health", (req, res) => {
  const dbStatus =
    mongoose.connection.readyState === 1 ? "Connected" : "Disconnected";

  res.status(200).json({
    success: true,
    message: "Backend server is healthy and running",
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

// Start the Express server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
