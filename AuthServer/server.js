require("dotenv").config();
const express = require("express");
const MakeConnection = require("./dbconfig/dbconfig");
const { Client } = require("./dbconfig/dbModel");
const fs = require("fs");
const path = require("path");
const { fileURLToPath } = require("url");
const crypto = require("crypto");
const axios = require("axios");
const app = express();
const port = 3001;
const { v4: uuidv4 } = require("uuid");
const bodyParser = require("body-parser");
const dataCenterURL = "http://localhost:3000/thirdypartyauth";
const jwt = require("jsonwebtoken");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

const JWT_SECRET = process.env.jwtsecretkey;
const authCodes = {};
const refreshTokens = {};

//making databse conections
MakeConnection();

app.post("/register", async (req, res) => {
  try {
    const { name, type, redirect_urls } = req.body;

    if (!name || !type || !redirect_urls) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const client_secret = generateUniqueId(200);
    const client_id = generateUniqueId(30);
    const client = new Client({
      client_id,
      client_secret,
      name,
      type,
      redirect_urls,
    });

    await client.save();
    res
      .status(201)
      .json({
        message: "Client registered successfully",
        client_id,
        client_secret,
      });
  } catch (error) {
    if (error.code === 11000) {
      // duplicate key error
      return res.status(409).json({ error: "client_id already exists" });
    }
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});



app.post("/authrequest/login", async (req, res) => {
  const { username, password } = req.body;
  console.log(username, " ", password);
  try {
    const authcode = await axios.post(dataCenterURL, {
      username,
      password,
    });
    console.log(authcode.data);
    res.send("ok");
  } catch (error) {
    console.log(error);
    res.json({ msg: "Internal server error" });
  }
});

app.get("/authorize", async (req, res) => {
  const { response_type, client_id, redirect_uri, state } = req.query;
  console.log("recieved client id is: ", client_id);
  const client = await Client.findOne({ client_id: client_id });

  if (!client) return res.status(400).send("Invalid client or redirect URI");
  if (response_type !== "code")
    return res.status(400).send("Unsupported response_type");

  // login + consent page 

  let page = fs.readFileSync(path.join(__dirname, "login.html"), "utf8");
  page = page
    .replace("{{client_id}}", client_id)
    .replace("{{redirect_uri}}", redirect_uri)
    .replace("{{state}}", state || "");

  res.send(page);
});

app.post("/login", async (req, res) => {
  console.log("check ", req.body);
  const { username, password, client_id, redirect_uri, state, scope } =
    req.body;
  try {
    const user = await axios.post(dataCenterURL, {
      username,
      password,
    });
    console.log(user.data);

    if (!user) return res.status(401).send("Invalid credentials");

    const code = uuidv4();
    authCodes[code] = {
      username,
      client_id,
      user_id: user.id,
      redirect_uri,
      scope,
      expires: Date.now() + 60000,
    };

    let redirectUrl = `${redirect_uri}?code=${code}`;
    if (state) redirectUrl += `&state=${state}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.log(error);
    res.json({ msg: "Internal server error" });
  }
});

app.post("/token", async (req, res) => {
  console.log(req.body);
  const {
    grant_type,
    code,
    refresh_token,
    client_id,
    client_secret,
    redirect_uri,
  } = req.body;
  const client = await Client.findOne({ client_id: client_id });

  if (!client) return res.status(400).send("Invalid client credentials");
  else if (client_secret !== client.client_secret)
    return res.status(400).send("Client id not matched");
  if (grant_type === "authorization_code") {
    const auth = authCodes[code];
    if (!auth || auth.expires < Date.now())
      return res.status(400).send("Invalid or expired code");
    if (auth.client_id !== client_id)
      return res.status(400).send("Mismatched client");

    // console.log("authode is: ",authCodes[code])
    delete authCodes[code];

    const accessToken = jwt.sign(
      { user_id: auth.user_id, client_id ,username:  auth.username},
      JWT_SECRET,
      { expiresIn: "15m" }
    );
    const newRefresh = uuidv4();
    refreshTokens[newRefresh] = { client_id, user_id: auth.user_id };
    console.log("refresh tokens: ", refreshTokens);
    return res.json({
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 900,
      refresh_token: newRefresh,
    });
  }

  if (grant_type === "refresh_token") {
    const data = refreshTokens[refresh_token];
    if (!data || data.client_id !== client_id)
      return res.status(400).send("Invalid refresh token");

    const newAccess = jwt.sign(
      { user_id: data.user_id, client_id },
      JWT_SECRET,
      { expiresIn: "15m" }
    );

    return res.json({
      access_token: newAccess,
      token_type: "Bearer",
      expires_in: 900,
    });
  }

  res.status(400).send("Unsupported grant_type");
});

app.post("/authrequest/callback", (req, res) => {
  res.send("This is login server");
});

app.post("/authrequest/token", (req, res) => {
  res.send("This is login server");
});
// /auth

app.listen(port, () => {
  console.log("AuthServer is runining at port ", port);
});

function generateUniqueId(length) {
  return crypto.randomBytes(length).toString("base64").slice(0, length);
}
