require('dotenv').config();
const mongoose = require('mongoose')
const url = process.env.MONGO_URL
const makeConnection = ()=>{mongoose.connect(url)
.then ((res)=>{
    // console.log(res);
    console.log("Resource Center data base connncted succesfully")

})
.catch((e)=>
{
    console.log(" Resource Center database connction error " )
    console.log(e);
}
)
}


module.exports = makeConnection
