const express = require("express");
const { route } = require("./user.routes");
const router = express.Router();
const {
  AddExpense,
  GetExpenses,
  GetExpense,
  UpdateExpense,
  DeleteExpense,
} = require("../controllers/expense.controller");
const validateExpenseCreate = require("../middleware/validateExpenseCreate");
const validateId = require("../middleware/validateId");

// create
router.post("/", validateExpenseCreate, AddExpense);

// read
router.get("/", GetExpenses);

// read
router.get("/:id", validateId, GetExpense);

// update
router.put("/:id", validateId, UpdateExpense);

// delete
router.delete("/:id", validateId, DeleteExpense);

module.exports = router;
