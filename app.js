const express = require("express");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const userRoutes = require("./routes/user.routes");

const cookieParser = require("cookie-parser");

const connect = require("./db/db");
connect();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/", userRoutes);

app.listen(3001, () => {
  console.log("Server is running on port 3000");
});

module.exports = app;
