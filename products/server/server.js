require("dotenv").config();
const express = require("express");
const connectDB = require("./db");
const Product = require("./product");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());

app.post("/", async (req, res) => {
  try {
    if (!req.body)
      return res.status(400).json({
        error: "Product details are required",
      });

    console.log("RAW BODY:", req.body);

    const { name, price, description, image } = req.body;
    console.log("Name: ", req.body.name);
    const product = new Product({ name, price, description, image });
    await product.save();
    res.status(201).json({ message: "Product added", product });
  } catch (err) {
    console.log("Error: ", err);
    res.status(500).json({ error: err });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ message: "products received", data: products });
  } catch (err) {
    res.status(500).json({ error, err });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Received product id: ", id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const products = await Product.findById(id);

    if (!products) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product received",
      data: products,
    });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

app.patch("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Received product id: ", id);

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      message: "Product received",
      data: product,
    });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

async function startServer() {
  await connectDB(); // 🔑 DB connection happens here

  app.listen(process.env.PORT || 3000, () => {
    console.log(`Server started at port ${process.env.PORT || 3000}`);
  });
}

startServer();
