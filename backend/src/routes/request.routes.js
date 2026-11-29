const express = require("express");
const router = express.Router();

const requestController = require("../controllers/request.controller");

router.post("/", requestController.executeRequest);

module.exports = router;