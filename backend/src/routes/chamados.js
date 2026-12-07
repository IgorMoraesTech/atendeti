const express = require("express");
const { criar, listar } = require("../controllers/chamados");
const autenticar = require("../middlewares/auth");

const router = express.Router();

router.use(autenticar);

router.post("/", criar);
router.get("/", listar);

module.exports = router;