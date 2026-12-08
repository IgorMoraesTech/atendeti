const express = require("express");
const { criar, listar, consultar, editar } = require("../controllers/chamados");
const autenticar = require("../middlewares/auth");

const router = express.Router();

router.use(autenticar);

router.post("/", criar);
router.get("/", listar);
router.get("/:id", consultar);
router.patch("/:id", editar);

module.exports = router;
