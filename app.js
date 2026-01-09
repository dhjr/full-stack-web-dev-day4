// const os = require("os");

// console.log(`The current working directory is ${os.homedir}`);
// console.log(`The platform is ${os.platform}`);
// console.log("HelloWorld");

// function Hello() {
//   console.log("Hello");
//   return;
//   Hello();
// }

// Hello();

const express = require("express");
const path = require("path");
const cors = require("cors");
const { items } = require("./products");
const app = express();
app.use(cors());
const connectDB = require("./mongo");

const port = 3000;

async function startServer() {
  const db = await connectDB();

  app.get("/test", async (req, res) => {
    const collection = db.collection("testCollection");
    const doc = await collection.findOne({});
    res.json(doc);
  });
}

app.get("/", (req, res) => {
  res.send("Hello World!");
  startServer();
});

app.get("/getfile", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/products", (req, res) => {
  res.send(items);
});

app.get("/products/:id", (req, res) => {
  try {
    const productId = parseInt(req.params?.id);
    console.log(productId);
    const product = items.find((prd) => prod.id === productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
  } catch (err) {
    console.log("Error occured: ", err);
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
