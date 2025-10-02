require('dotenv').config();
const express = require("express")
const app = express();
const port = process.env.PORT
const Authroute = require("./Routes/Authroute")
const thirdypartyauthRoute = require ("./Routes/thirdypartyauthRoute");
const makeConnection = require("./dbconfig/db.config");
app.use(express.json())

makeConnection();


app.use('/auth' , Authroute );
// app.use("/api/dashboard" , DashBoardRoute);
//thirdypartyauth
app.use('/thirdypartyauth', thirdypartyauthRoute)

app.listen(port ,()=>{
	console.log(`Resource_center is listening at port ${port}`)
})
