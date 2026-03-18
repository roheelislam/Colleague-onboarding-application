const express = require("express");
const cors = require("cors");
const { default: mongoose } = require("mongoose");
require("dotenv").config();

const userRoutes = require("./router/userRoutes");
const onboardingRoutes = require("./router/onboardingRoutes");
const analyticsRoutes = require("./router/analyticsRoutes");
const acronymRoutes = require("./router/acronymRoutes");

const User = require("./models/userModel");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SentinelAI health check endpoint
app.get("/health", (req, res) => {
  const dbStateMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  const dbState = mongoose.connection.readyState;
  res.json({
    status: "healthy",
    service: "colleague-onboarding",
    db: dbStateMap[dbState] || "unknown",
  });
});

app.get("/api", (req, res) => {
  res.send({ status: true, message: "Server is running" });
});

app.use("/api/user", userRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/acronym", acronymRoutes);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("database connection successful"))
  .catch((err) => console.log(err));
