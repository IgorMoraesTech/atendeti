const Chamado = require("../models/Chamado");

async function criar(req, res) {
  const dados = req.body;

  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return res.status(400).json({
      mensagem: "Dados do chamado inválidos."
    });
  }

  const camposPermitidos = [
    "titulo",
    "descricao",
    "categoria",
    "prioridade",
    "status"
  ];

  if (Object.keys(dados).some(campo => !camposPermitidos.includes(campo))) {
    return res.status(400).json({
      mensagem: "Existem campos não permitidos."
    });
  }

  if (Object.values(dados).some(valor => typeof valor !== "string")) {
    return res.status(400).json({
      mensagem: "Os campos do chamado devem ser textos."
    });
  }

  const { titulo, descricao, categoria, prioridade, status } = dados;

  try {
    const chamado = await Chamado.create({
      titulo,
      descricao,
      categoria,
      prioridade,
      status,
      usuario: req.usuarioId
    });

    return res.status(201).json(chamado);
  } catch (erro) {
    if (erro.name === "ValidationError") {
      return res.status(400).json({
        mensagem: "Preencha os dados do chamado corretamente."
      });
    }

    return res.status(500).json({
      mensagem: "Não foi possível criar o chamado."
    });
  }
}

async function listar(req, res) {
  try {
    const chamados = await Chamado.find({
      usuario: req.usuarioId
    }).sort({ createdAt: -1, _id: -1 });

    return res.status(200).json(chamados);
  } catch {
    return res.status(500).json({
      mensagem: "Não foi possível listar os chamados."
    });
  }
}

module.exports = { criar, listar };