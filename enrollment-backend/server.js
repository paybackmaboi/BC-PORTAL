// server.js
const express = require("express");
const cors = require("cors");
require('dotenv').config();

const app = express();

var corsOptions = {
  origin: "http://localhost:3000" // Allow requests from your React frontend
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Database connection and sync
const db = require("./models");

// Sync models with the database (creates tables if they don't exist)
// Use { alter: true } to update schema without dropping data (be careful in production)
// Use { force: true } to drop and recreate tables (DANGEROUS - only for dev/reset)
db.sequelize.sync({ alter: true }) // Recommended for development
  .then(() => {
    console.log("Database synced successfully.");
  })
  .catch((err) => {
    console.log("Failed to sync database: " + err.message);
  });

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Enrollment System API." });
});

// Import and use routes
require("./routes/student.routes")(app);
require("./routes/course.routes")(app);
require("./routes/enrollment.routes")(app);

// Set port, listen for requests
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});