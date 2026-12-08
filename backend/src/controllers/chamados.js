const Chamado = require("../models/Chamado");

async function criar(req, res, next) {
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
  return next(erro);
  }
}

async function listar(req, res, next) {
  try {
    const chamados = await Chamado.find({
      usuario: req.usuarioId
    }).sort({ createdAt: -1, _id: -1 });

    return res.status(200).json(chamados);
  } catch (erro) {
  return next(erro);
  }
}

async function consultar(req, res, next) {
  const { id } = req.params;

  if (!/^[a-f0-9]{24}$/i.test(id)) {
    return res.status(400).json({
      mensagem: "Identificador do chamado invalido."
    });
  }

  try {
    const chamado = await Chamado.findOne({
      _id: id,
      usuario: req.usuarioId
    });

    if (!chamado) {
      return res.status(404).json({
        mensagem: "Chamado nao encontrado."
      });
    }

    return res.status(200).json(chamado);
  } catch (erro) {
  return next(erro);
  }
}

async function editar(req, res, next) {
  const { id } = req.params;
  const dados = req.body;

  if (!/^[a-f0-9]{24}$/i.test(id)) {
    return res.status(400).json({
      mensagem: "Identificador do chamado invalido."
    });
  }

  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return res.status(400).json({
      mensagem: "Dados do chamado invalidos."
    });
  }

  const camposPermitidos = [
    "titulo",
    "descricao",
    "categoria",
    "prioridade",
    "status"
  ];

  const campos = Object.keys(dados);

  if (campos.length === 0) {
    return res.status(400).json({
      mensagem: "Informe pelo menos um campo para atualizar."
    });
  }

  if (campos.some(campo => !camposPermitidos.includes(campo))) {
    return res.status(400).json({
      mensagem: "Existem campos nao permitidos."
    });
  }

  if (Object.values(dados).some(valor => typeof valor !== "string")) {
    return res.status(400).json({
      mensagem: "Os campos do chamado devem ser textos."
    });
  }

  try {
    const chamado = await Chamado.findOneAndUpdate(
      {
        _id: id,
        usuario: req.usuarioId
      },
      { $set: dados },
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!chamado) {
      return res.status(404).json({
        mensagem: "Chamado nao encontrado."
      });
    }

    return res.status(200).json(chamado);
  } catch (erro) {
  return next(erro);
  }
}

async function excluir(req, res, next) {
  const { id } = req.params;

  if (!/^[a-f0-9]{24}$/i.test(id)) {
    return res.status(400).json({
      mensagem: "Identificador do chamado inválido."
    });
  }

  try {
    const chamado = await Chamado.findOneAndDelete({
      _id: id,
      usuario: req.usuarioId
    });

    if (!chamado) {
      return res.status(404).json({
        mensagem: "Chamado não encontrado."
      });
    }

    return res.status(204).end();
  } catch (erro) {
    return next(erro);
  }
}

module.exports = { criar, listar, consultar, editar, excluir };
