// requirre() is a built-in function in Node.js that is used to import:
//External packages
// Built-in Node modules
// User-defined local files
// ex: require("express") -> Load the express package from node_modules and store it inside a variable called express.

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const cookieParser = require("cookie-parser");

//Load Environment Variables
dotenv.config();
//Create Express Application express() creates your entire backend application
const app = express();
// cors config
app.use(cors());
// Parse JSON request body
app.use(express.json());

// DB connection
connectDB();

app.use(cookieParser());

// Routes
const userRoutes = require("./src/routes/user.routes");
app.use("/api/users", userRoutes);




// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});


// app.get("/", (req, res) => {
//   res.send("Server OK");
// });

//FULL FLOW DIAGRAM

// server.js (entry)
//       ↓
// express.json middleware
//       ↓
// Route: /api/users
//       ↓
// Controller → create()
//       ↓
// Service → createUser()
//       ↓
// Repository → createUser()
//       ↓
// Mongoose Schema
//       ↓
// MongoDB (insert)
//       ↓
// Repository returns saved user
//       ↓
// Service returns user
//       ↓
// Controller sends response
//       ↓
// Client receives response
