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
const { items } = require("./products");
const cors = require("cors");
const app = express();
app.use(cors());
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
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

const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://DhananjayR:mongopassword@cluster1.jm6m2l8.mongodb.net/?appName=Cluster1";

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas");

    const database = client.db("myFirstDatabase");
    const collection = database.collection("testCollection");

    // Example: find one document
    const doc = await collection.findOne({});
    console.log(doc);
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

run();
