require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/Login.Router");
const orgRoutes = require("./routes/Organization.Router");
const featureRoutes = require("./routes/Feature.routes");
const userRoutes = require("./routes/user.routes");
const authMiddleware = require("./Middleware/jwtAuthMiddleware");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/organizations", orgRoutes);
app.use("/features", featureRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Feature Flag API Running...");
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server Error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
