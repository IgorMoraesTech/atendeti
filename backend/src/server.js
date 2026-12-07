require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Usuario = require("./models/Usuario");
const healthRouter = require("./routes/health");

const app = express();
const port = process.env.PORT || 3000;

app.use("/api", healthRouter);

async function iniciar() {
  if (!process.env.MONGO_URI) {
    console.error("Defina MONGO_URI no arquivo .env do back-end.");
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    await Usuario.init();
  } catch {
    console.error("Falha ao preparar o MongoDB. Confira MONGO_URI e o acesso ao banco.");
    await mongoose.disconnect();
    process.exitCode = 1;
    return;
  }

  app.listen(port, () => {
    console.log(`AtendeTI rodando em http://localhost:${port}`);
  });
}

iniciar();
