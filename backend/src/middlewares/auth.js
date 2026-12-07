const jwt = require("jsonwebtoken");

function autenticar(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      mensagem: "Token não informado."
    });
  }

  const partes = authorization.split(" ");

  if (partes.length !== 2 || partes[0] !== "Bearer" || !partes[1]) {
    return res.status(401).json({
      mensagem: "Token inválido."
    });
  }

  try {
    const dados = jwt.verify(partes[1], process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });

    if (
      typeof dados.sub !== "string" ||
      !/^[a-f0-9]{24}$/i.test(dados.sub) ||
      typeof dados.exp !== "number"
    ) {
      return res.status(401).json({
        mensagem: "Token inválido."
      });
    }

    req.usuarioId = dados.sub;

    return next();
  } catch {
    return res.status(401).json({
      mensagem: "Token inválido ou expirado."
    });
  }
}

module.exports = autenticar;