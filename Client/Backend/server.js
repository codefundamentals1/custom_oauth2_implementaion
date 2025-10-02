require('dotenv').config()
const express = require('express')
const axios = require('axios')
const app = express();
app.use(express.json())
const port  = process.env.PORT
const makeConnection = require('./dbconfig/db.config')
makeConnection();
const dummyclient = {
  "_id": {
    "$oid": "68dad8b0e45f847eb951691d"
  },
  "client_id": "Am6M1Op9UlIbZ15Xt6TxysrM6H/NE",
  "client_secret": "abNw1hsqWATO1hXqgjZ2JkWaaWA5MVMiqFrpKsTME4VyyAKjxbPHlSDUhtnfFmD06iHNPBTEX0yxrHM3zO9fS48M4zq/U+p9No7rmnsKO7RA9BwaMWCzCJP6qocq7RxSx/ZDnTd/tuutf+2JhkuAwUX4N67r7F/uwwu/oTEwIe3+jUGkIrvLiw90/klg5x34YKvLbE57",
  "name": "Client Name",
  "type": "public",
  "redirect_urls": [
    "http://localhost:3002/callback",
    "https://example.com/callback2"
  ],
  "created_at": {
    "$date": "2025-09-29T19:06:24.545Z"
  }
}

app.get('/', (req ,res)=>{
    res.status(200).json({msg: "Server is up"})
})

app.get("/login", (req, res) => {
  const authUrl = `http://localhost:3001/authorize` +
    `?response_type=code` +
    `&client_id=${dummyclient.client_id}` +
    `&redirect_uri=${dummyclient.redirect_urls[0]}` +
    `&state=xyz123`;
  res.redirect(authUrl);
});



app.get("/callback", async (req, res) => {
  const { code } = req.query;
  try {
    const response = await axios.post("http://localhost:3001/token", {
      grant_type: "authorization_code",
      code,
      redirect_uri: dummyclient.redirect_urls[0],
      client_id: dummyclient.client_id,
      client_secret: dummyclient.client_secret
    });
    //tokens recieved here
    // req.tokens = response.data; // store 
    // res.json(response.data);
    //this is the optional 
    console.log(response.data)
    const user_data = await axios.get("http://localhost:3000/thirdypartyauth/access_data",{
      headers: {
        access_token: response.data.access_token
      }
    })
    console.log("recieved data from Resource server ",user_data.data);
    res.json(user_data.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});




app.listen(port , ()=>{
    console.log(`Client server is up at ${port}`)
})