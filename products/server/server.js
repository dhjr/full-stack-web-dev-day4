require("dotenv").config();
const express = require("express");
const connectDB = require("./db");

const app = express();

async function startServer() {
  await connectDB(); // 🔑 DB connection happens here

  app.listen(process.env.PORT || 3000, () => {
    console.log(`Server started at port ${process.env.PORT || 3000}`);
  });
}

startServer();
