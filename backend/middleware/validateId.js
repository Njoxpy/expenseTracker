const mongoose = require("mongoose");
const validateId = async (req, res, next) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Enter valid id" });
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Enter valid id" });
  }

  next();
};

module.exports = validateId;
