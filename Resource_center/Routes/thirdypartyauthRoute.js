const express = require("express")
const controller = require('../Controllers/thirdypartyauth.controller')
const router = express.Router();
router.post("/" ,controller.login)


module.exports = router;