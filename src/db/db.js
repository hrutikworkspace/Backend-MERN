const mongoose = require("mongoose");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectMongoDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB!");
}

module.exports = connectMongoDB;