const mongoose = require("mongoose");

const ConnectDb = async (req, res) => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    await mongoose.connect(MONGO_URI);

    console.log("Connected to DB");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

// pooling

module.exports = ConnectDb;
