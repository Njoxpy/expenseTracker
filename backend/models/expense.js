const mongoose = require("mongoose");
const { type } = require("node:os");
const expenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      min: 0,
      required: true,
    },

    details: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        "Groceries",
        "Leisure",
        "Electronics",
        "Utilities",
        "Clothing",
        "Health",
      ],
      required: true,
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      //   reference: "user"
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const Expense = mongoose.model("expense", expenseSchema);
module.exports = Expense;
// createdBy
