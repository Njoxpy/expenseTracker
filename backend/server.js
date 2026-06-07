const express = require("express");
const dotenv = require("dotenv").config();
const app = express();

const ConnectDb = require("./config/DB");
const userRoutes = require("./routes/user.routes");
const expenseRoute = require("./routes/expense.routes");

ConnectDb();

// listen for requests
const PORT = process.env.PORT || 4000;

// console.log(process.env.MONGO_URI);
app.use(express.json());

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/expenses", expenseRoute);

app.listen(PORT, () => {
  console.log(`Listening at: http://localhost:${PORT}`);
});

// how to handle undefined environemt variables
