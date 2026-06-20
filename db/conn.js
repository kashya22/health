const { MongoClient } = require("mongodb");
const mongoose = require("mongoose");
mongoose.set("strictQuery", false);
require("dotenv").config();

console.log("URI exists:", !!process.env.MONGO_URI);

const client = mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
  })
  .then(() => {
    console.log("DB connected");
    console.log("Connected DB:", mongoose.connection.name);
  })
  .catch((error) => {
    console.log("Error: ", error);
    return error;
  });

module.exports = client;