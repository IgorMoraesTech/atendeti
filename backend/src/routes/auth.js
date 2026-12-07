const express = require("express");
const { cadastrar } = require("../controllers/auth");

const router = express.Router();

router.post("/register", cadastrar);

module.exports = router;