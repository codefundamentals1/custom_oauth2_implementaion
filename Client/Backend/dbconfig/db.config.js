require('dotenv').config;
const mongoose = require("mongoose");

const url = process.env.MONGO_DB_URL;
async function makeConnection() {
  try {
    const result = await mongoose.connect(url);
    console.log("client_Database connected Successfully ");
  } catch (error) {
    console.log(error);
    console.log("client_Database database connection error ");
  }
}

module.exports = makeConnection;
