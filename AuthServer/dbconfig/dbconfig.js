require('dotenv').config();
const url = process.env.MONGO_DB_URL
const mongoose = require("mongoose");
function MakeConnection() {
  try {
    mongoose.connect(url)
    .then((res)=> {
        // console.log(res);
        console.log("AuthServer Db connected succesfuly")
    })
  } catch (error) {
    console.log(error)
    console.log("AuthServer Database connection error")
  }
}

module.exports = MakeConnection;