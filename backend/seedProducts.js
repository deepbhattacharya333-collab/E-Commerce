const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

dotenv.config({ path: path.join(__dirname, ".env") });

const sampleProducts = [
  {
    name: "Wireless Bluetooth Earbuds",
    description:
      "Compact wireless earbuds with crisp stereo sound, 24-hour charging case, and touch controls.",
    price: 1299,
    category: "Electronics",
    stock: 3, // Low stock -> triggers "Low" Inventory Alert
    imageUrl:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "USB-C 7-in-1 Multiport Hub",
    description:
      "Aluminum USB-C hub with 4K HDMI, USB 3.0 ports, SD card reader, and 100W power delivery.",
    price: 1499,
    category: "Electronics",
    stock: 8, // Medium stock -> triggers "Medium" Inventory Alert
    imageUrl:
      "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Ergonomic Laptop Stand",
    description:
      "Foldable aluminum laptop riser with 6 adjustable height angles for comfortable studying and coding.",
    price: 899,
    category: "Accessories",
    stock: 4, // Low stock -> triggers "Low" Inventory Alert
    imageUrl:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Mechanical Gaming Keyboard",
    description:
      "Compact 75% mechanical keyboard with tactile switches and subtle white LED backlighting.",
    price: 2499,
    category: "Electronics",
    stock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Minimalist Everyday Backpack",
    description:
      "Water-resistant 15.6-inch laptop backpack with padded shoulder straps and organized pockets.",
    price: 1199,
    category: "Accessories",
    stock: 22,
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Classic Cotton Hoodie",
    description:
      "Soft breathable fleece hoodie designed for everyday campus wear and chilly evening labs.",
    price: 999,
    category: "Clothing",
    stock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Modern LED Desk Lamp",
    description:
      "Dimmable LED study lamp with 3 color temperature modes and flexible neck.",
    price: 749,
    category: "Home & Living",
    stock: 12, // Medium stock -> triggers "Medium" Inventory Alert
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Clean Code Handbook",
    description:
      "Essential software engineering guide on writing readable, maintainable, and testable code.",
    price: 599,
    category: "Books",
    stock: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80",
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    const existingCount = await Product.countDocuments();
    if (existingCount > 0) {
      console.log(
        `Products collection already has ${existingCount} items. Skipping seed.`
      );
      await mongoose.connection.close();
      process.exit(0);
    }

    await Product.insertMany(sampleProducts);
    console.log(`Seeded ${sampleProducts.length} sample products successfully!`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error.message);
    process.exit(1);
  }
};

seedProducts();
