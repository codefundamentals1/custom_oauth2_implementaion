const express = require("express");
const users = require("../static/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const { usermodel } = require("../dbconfig/db.model");

const jwtsecretkey = process.env.jwtsecretkey;

async function verifyPassword(plainPassword, hashedPassword) {
  const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
  return isMatch; // true if the passwords match, false if they don't
}

exports.login = async (req, res) => {
  console.log(req.body);

  if (!req.body) {
    res.status(400).json({ msg: "Data is invalid" });
  }

  const data = req.body;
  const user = await usermodel.findOne({ username: data.username });

  // const user = users.find((item) => item.username === data.username);
  if (user) {
    const isValidPassword = await verifyPassword(data.password, user.password);
    if (isValidPassword) {
      //   res.json({ username: "logged in" });
      const token = jwt.sign(user.username, process.env.jwtsecretkey);
      console.log(token);
      const senddata = { username: user.username, token: token };

      res.status(200).json(senddata);
    } else res.json({ msg: "passeword is incrrect" });
  } else {
    res.status(401).json({ msg: "user not registerd" });
  }
};

exports.access_data = async (req, res) => {
  console.log("data access request recieved")
  const access_token = req.headers.access_token;
  if (!access_token)
    return res.status(400).json({ msg: "Access token not provided" });
  const user_data = jwt.verify(access_token, jwtsecretkey);
  console.log("username is : ", user_data.username)
  const user = await usermodel.findOne({ username: user_data.username }).lean();
  if (!user) return res.status(400).json({ msg: " user not registered" });
  console.log(user);
  let send_data={
    username: user.username,
    msg: "data successfully verified "
  }
  res.status(200).json(send_data);
};
