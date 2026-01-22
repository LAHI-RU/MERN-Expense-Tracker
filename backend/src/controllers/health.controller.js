exports.healthCheck = (req, res) => {
  res.json({
    success: true,
    message: "Expense Tracker API is healthy"
  });
};
