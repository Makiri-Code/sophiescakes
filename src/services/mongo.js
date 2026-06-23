const mongoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL;

mongoose.connection.once("open", () => {
  console.log("MongoDB is ready!");
});

mongoose.connection.on("error", (error) => {
  console.error("DB Error", error);
});

async function connectToMongo() {
  await mongoose.connect(MONGO_URL);
}

module.exports = {
  connectToMongo,
};
