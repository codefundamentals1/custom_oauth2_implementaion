const express = require("express")
const app = express();
const port = 3000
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
	console.log(`app is listening at port ${port}`)
})
