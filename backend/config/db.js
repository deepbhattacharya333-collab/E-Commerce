const mongoose = require("mongoose");
const dns = require("dns");

// Use public DNS servers so mongodb+srv:// SRV lookup works reliably on Windows
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Connect to MongoDB Atlas using the connection string from .env
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("Error: MONGO_URI is not defined in your .env file.");
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit with failure code if database connection fails
    process.exit(1);
  }
};

module.exports = connectDB;
