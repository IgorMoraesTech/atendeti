function tratarErros(erro, req, res, next) {
  if (res.headersSent) {
    return next(erro);
  }

  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({
      mensagem: "JSON inválido."
    });
  }

  if (erro.type === "entity.too.large") {
    return res.status(413).json({
      mensagem: "Dados da requisição muito grandes."
    });
  }

  if (erro.name === "ValidationError" || erro.name === "CastError") {
    return res.status(400).json({
      mensagem: "Dados inválidos."
    });
  }

  if (erro.code === 11000) {
    return res.status(409).json({
      mensagem: "E-mail já cadastrado."
    });
  }

  return res.status(500).json({
    mensagem: "Erro interno do servidor."
  });
}

module.exports = tratarErros;
