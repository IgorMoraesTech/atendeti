const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");

async function cadastrar(req, res) {
  const dados = req.body;

  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return res.status(400).json({
      mensagem: "Dados de cadastro inválidos."
    });
  }

  const camposPermitidos = ["nome", "email", "senha"];

  if (Object.keys(dados).some(campo => !camposPermitidos.includes(campo))) {
    return res.status(400).json({
      mensagem: "Existem campos não permitidos."
    });
  }

  const { nome, email, senha } = dados;

  if (
    typeof nome !== "string" ||
    typeof email !== "string" ||
    typeof senha !== "string"
  ) {
    return res.status(400).json({
      mensagem: "Preencha nome, e-mail e senha corretamente."
    });
  }

  const nomeNormalizado = nome.trim();
  const emailNormalizado = email.trim().toLowerCase();

  if (nomeNormalizado.length < 3 || nomeNormalizado.length > 100) {
    return res.status(400).json({
      mensagem: "O nome deve ter entre 3 e 100 caracteres."
    });
  }

  if (
    emailNormalizado.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)
  ) {
    return res.status(400).json({
      mensagem: "Informe um e-mail válido."
    });
  }

  if (senha.length < 8 || Buffer.byteLength(senha, "utf8") > 72) {
    return res.status(400).json({
      mensagem: "A senha deve ter pelo menos 8 caracteres e no máximo 72 bytes."
    });
  }

  try {
    const usuarioExistente = await Usuario.findOne({
      email: emailNormalizado
    });

    if (usuarioExistente) {
      return res.status(409).json({
        mensagem: "E-mail já cadastrado."
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
      nome: nomeNormalizado,
      email: emailNormalizado,
      senha: senhaHash
    });

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso.",
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email
      }
    });
  } catch (erro) {
    if (erro.code === 11000) {
      return res.status(409).json({
        mensagem: "E-mail já cadastrado."
      });
    }

    if (erro.name === "ValidationError") {
      return res.status(400).json({
        mensagem: "Dados de cadastro inválidos."
      });
    }

    return res.status(500).json({
      mensagem: "Não foi possível cadastrar o usuário."
    });
  }
}

async function entrar(req, res) {
  const dados = req.body;

  if (
    !dados ||
    typeof dados !== "object" ||
    Array.isArray(dados) ||
    Object.keys(dados).some(campo => !["email", "senha"].includes(campo))
  ) {
    return res.status(400).json({
      mensagem: "Dados de login inválidos."
    });
  }

  const { email, senha } = dados;

  if (
    typeof email !== "string" ||
    typeof senha !== "string" ||
    !email.trim() ||
    !senha ||
    email.length > 254 ||
    Buffer.byteLength(senha, "utf8") > 72
  ) {
    return res.status(400).json({
      mensagem: "Informe e-mail e senha corretamente."
    });
  }

  try {
    const usuario = await Usuario.findOne({
      email: email.trim().toLowerCase()
    }).select("+senha");

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      return res.status(401).json({
        mensagem: "E-mail ou senha incorretos."
      });
    }

    const token = jwt.sign(
      { sub: usuario._id.toString() },
      process.env.JWT_SECRET,
      { algorithm: "HS256", expiresIn: "1d" }
    );

    return res.status(200).json({
      mensagem: "Login realizado com sucesso.",
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email
      }
    });
  } catch {
    return res.status(500).json({
      mensagem: "Não foi possível realizar o login."
    });
  }
}

module.exports = { cadastrar, entrar };