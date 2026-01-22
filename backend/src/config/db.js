const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log("MONGO_URI missing in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
