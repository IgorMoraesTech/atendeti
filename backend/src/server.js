require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const healthRouter = require("./routes/health");
const authRouter = require("./routes/auth");
const chamadosRouter = require("./routes/chamados");
const Usuario = require("./models/Usuario");
const tratarErros = require("./middlewares/erros");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use("/api", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/chamados", chamadosRouter);
app.use((req, res) => {
  return res.status(404).json({
    mensagem: "Rota não encontrada."
  });
});

app.use(tratarErros);

async function iniciarServidor() {
  if (
    !process.env.JWT_SECRET ||
    Buffer.byteLength(process.env.JWT_SECRET, "utf8") < 32
  ) {
    console.error("Configure uma chave JWT_SECRET segura no arquivo .env.");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Usuario.init();

    console.log("MongoDB conectado com sucesso.");

    app.listen(port, () => {
      console.log(`AtendeTI rodando em http://localhost:${port}`);
    });
  } catch {
    console.error("Não foi possível conectar ao MongoDB.");
    process.exit(1);
  }
}

iniciarServidor();