const Expense = require("../models/Expense");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { ok } = require("../utils/apiResponse");

// POST /api/expenses
exports.createExpense = asyncHandler(async (req, res) => {
  const { amount, category, date, note } = req.body;

  const expense = await Expense.create({
    amount,
    category,
    date,
    note: note ?? ""
  });

  return ok(res, expense, "Expense created", 201);
});

// GET /api/expenses?month=2026-01&category=food
exports.getExpenses = asyncHandler(async (req, res) => {
  const { month, category } = req.query;

  const filter = {};

  // Filter by category
  if (category) filter.category = category;

  // Filter by month (YYYY-MM)
  if (month) {
    const start = new Date(`${month}-01T00:00:00.000Z`);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    filter.date = { $gte: start, $lt: end };
  }

  const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
  return ok(res, expenses, "Expenses fetched");
});

// GET /api/expenses/:id
exports.getExpenseById = asyncHandler(async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) throw new AppError("Expense not found", 404);
  return ok(res, expense, "Expense fetched");
});

// PATCH /api/expenses/:id
exports.updateExpense = asyncHandler(async (req, res) => {
  const updates = {};

  if (req.body.amount !== undefined) updates.amount = req.body.amount;
  if (req.body.category !== undefined) updates.category = req.body.category;
  if (req.body.date !== undefined) updates.date = req.body.date;
  if (req.body.note !== undefined) updates.note = req.body.note;

  const expense = await Expense.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  if (!expense) throw new AppError("Expense not found", 404);
  return ok(res, expense, "Expense updated");
});

// DELETE /api/expenses/:id
exports.deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) throw new AppError("Expense not found", 404);
  return ok(res, null, "Expense deleted");
});
