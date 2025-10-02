const express = require("express")
const controller = require('../Controllers/thirdypartyauth.controller')
const router = express.Router();
router.post("/" ,controller.login)
router.get('/access_data', controller.access_data)


module.exports = router;