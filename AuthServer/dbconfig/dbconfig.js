const mongoose = require("mongoose");
const url = "mongodb://localhost:27017/privateAuthServer";
function MakeConnection() {
  try {
    mongoose.connect(url)
    .then((res)=> {
        // console.log(res);
        console.log("Db connected succesfuly")
    })
  } catch (error) {
    console.log(error)
    console.log("internal server error")
  }
}

module.exports = MakeConnection;