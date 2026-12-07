const bcrypt = require("bcrypt");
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

module.exports = { cadastrar };