// ─────────────────────────────────────────────────────────────────────────────
// db.js — Database connection
//
// This file connects our app to MongoDB using Mongoose.
// We call connectDB() once when the server starts.
// If the connection fails, the process exits (crash fast is safer than running broken).
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // process.env.MONGO_URI comes from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options silence deprecation warnings in newer Mongoose versions
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    // Exit with failure code so process managers (like PM2) know to restart
    process.exit(1);
  }
};

module.exports = connectDB;
