const express = require("express");
const cors = require("cors");
require("dotenv").config();
const readmeRoutes = require("./routes/readmeRoutes");
const connectDB = require("./config/db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/readme", readmeRoutes);
// Test route
app.get("/", (req, res) => {
  res.json({
    message: "README Generator API is running",
  });
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${ PORT }`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();