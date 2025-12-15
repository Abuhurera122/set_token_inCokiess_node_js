const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.log("DB error:", err.message);
  }
};

module.exports = connectDB;


// process.env → an object in Node.js that holds environment variables.
// process is a global object in Node.js.
// It provides info about the current running Node.js process (your app).
// process.env → environment variables of this process.