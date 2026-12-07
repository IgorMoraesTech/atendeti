const express = require("express");
const { cadastrar, entrar } = require("../controllers/auth");
const autenticar = require("../middlewares/auth");

const router = express.Router();

router.post("/register", cadastrar);
router.post("/login", entrar);

router.get("/me", autenticar, (req, res) => {
  return res.json({ id: req.usuarioId });
});

module.exports = router;