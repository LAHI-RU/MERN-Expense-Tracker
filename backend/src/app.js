const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const expenseRoutes = require("./routes/expense.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/expenses", expenseRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler last
app.use(errorMiddleware);

module.exports = app;
