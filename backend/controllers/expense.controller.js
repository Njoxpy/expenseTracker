const Expense = require("../models/expense");

// create
const AddExpense = async (req, res) => {
  try {
    const { amount, details, category, date } = req.body;

    const newExpense = await Expense.create({
      amount,
      details,
      category,
      date,
    });

    res.status(200).json({ message: "new expense added", newExpense });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error!" });
  }
};

// read
const GetExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });

    if (expenses.length === 0) {
      return res.status(200).json({ message: "No expense found" });
    }

    res.status(200).json({ message: expenses });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error!" });
  }
};

// update
const GetExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findById({ _id: id });

    if (!expense) {
      return res.status(200).json({ message: "expense not found" });
    }

    res.status(200).json({ message: expense });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error!" });
  }
};

const UpdateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedExpense = await Expense.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Updated sucessfully", updatedExpense });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error!" });
  }
};

//
const DeleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense) {
      return res.status(404).json({ message: "Not found!" });
    }

    res.status(200).json({ message: "Deleted sucessfully", deletedExpense });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Internal server error!" });
  }
};

module.exports = {
  AddExpense,
  GetExpenses,
  GetExpense,
  UpdateExpense,
  DeleteExpense,
};
