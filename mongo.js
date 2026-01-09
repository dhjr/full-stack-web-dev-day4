const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://DhananjayR:<db_password>@cluster1.jm6m2l8.mongodb.net/?appName=Cluster1";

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
