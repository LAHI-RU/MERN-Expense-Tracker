const AppError = require("../utils/AppError");

const allowedCategories = ["food", "travel", "bills", "shopping", "other"];

function validateCreateExpense(req, res, next) {
  const { amount, category, date, note } = req.body;
  const errors = [];

  if (amount === undefined || typeof amount !== "number" || amount <= 0) {
    errors.push("Amount is required and must be a number greater than 0");
  }

  if (!category || !allowedCategories.includes(category)) {
    errors.push('Category must be one of: "food", "travel", "bills", "shopping", "other"');
  }

  if (!date || isNaN(Date.parse(date))) {
    errors.push("Date is required and must be a valid date (YYYY-MM-DD)");
  }

  if (note !== undefined && typeof note !== "string") {
    errors.push("Note must be a string");
  }

  if (errors.length) return next(new AppError("Invalid input", 400, errors));
  next();
}

function validateUpdateExpense(req, res, next) {
  const { amount, category, date, note } = req.body;
  const errors = [];

  if (amount !== undefined && (typeof amount !== "number" || amount <= 0)) {
    errors.push("Amount must be a number greater than 0");
  }

  if (category !== undefined && !allowedCategories.includes(category)) {
    errors.push('Category must be one of: "food", "travel", "bills", "shopping", "other"');
  }

  if (date !== undefined && isNaN(Date.parse(date))) {
    errors.push("Date must be a valid date (YYYY-MM-DD)");
  }

  if (note !== undefined && typeof note !== "string") {
    errors.push("Note must be a string");
  }

  if (errors.length) return next(new AppError("Invalid input", 400, errors));
  next();
}

module.exports = { validateCreateExpense, validateUpdateExpense };
