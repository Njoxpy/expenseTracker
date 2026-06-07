const validateExpenseCreate = (req, res, next) => {
  const { amount, details, category, date } = req.body;

  if (!amount || !details || !category) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (typeof amount != "number") {
    return res.status(400).json({ message: "Amount should be a number" });
  }

  const validCategories = [
    "Groceries",
    "Leisure",
    "Electronics",
    "Utilities",
    "Clothing",
    "Health",
  ];

  if (!validCategories.includes(category)) {
    return res.status(400).json({ message: "Enter a valid category" });
  }

  next();
};

module.exports = validateExpenseCreate;
