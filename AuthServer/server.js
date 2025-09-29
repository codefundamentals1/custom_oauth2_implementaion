const express = require('express')
const MakeConnection = require("./dbconfig/dbconfig")
const {Client} = require('./dbconfig/dbModel')
const crypto=  require('crypto')
const axios = require('axios')
const app = express()
const port = 3001
const dataCenterURL = "http://localhost:3000/thirdypartyauth"
app.use(express.json())

MakeConnection()


app.post("/register", async (req, res) => {
  try {
    const { name, type, redirect_urls } = req.body;

    if ( !name || !type || !redirect_urls) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const client_secret = generateUniqueId(200);
	const client_id=  generateUniqueId(30);
    const client = new Client({
      client_id,
      client_secret,
      name,
      type,
      redirect_urls,
    });

    await client.save();
    res.status(201).json({ message: "Client registered successfully", client_id, client_secret });
  } catch (error) {
    if (error.code === 11000) {
      // duplicate key error
      return res.status(409).json({ error: "client_id already exists" });
    }
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});




app.post('/authrequest/login', async(req , res)=>{
      const {username , password} = req.body;
      console.log(username ,  " " , password);
      try {
        
      
      const authcode = await axios.post(dataCenterURL,{
        username ,
        password
      } )
      console.log(authcode.data)
      res.send
      ("ok")
      } catch (error) {
        console.log(error)
        res.json({msg:"Internal server error"})
      }
      
	
})


app.post('/authrequest/callback', (req , res)=>{
	res.send("This is login server")
})

app.post('/authrequest/token', (req , res)=>{
	res.send("This is login server")
})
// /auth 

app.listen(port , ()=>{
	console.log("app is runining at port " , port);
})



function generateUniqueId(length) {
    return crypto.randomBytes(length).toString('base64').slice(0, length);
}