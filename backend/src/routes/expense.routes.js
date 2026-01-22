const router = require("express").Router();

const {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
} = require("../controllers/expense.controller");

const {
  validateCreateExpense,
  validateUpdateExpense
} = require("../middlewares/validateExpense.middleware");

router.post("/", validateCreateExpense, createExpense);
router.get("/", getExpenses);
router.get("/:id", getExpenseById);
router.patch("/:id", validateUpdateExpense, updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
