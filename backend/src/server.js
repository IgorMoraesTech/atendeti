require("dotenv").config();

const express = require("express");
const healthRouter = require("./routes/health");

const app = express();
const port = process.env.PORT || 3000;

app.use("/api", healthRouter);

app.listen(port, () => {
  console.log(`AtendeTI rodando em http://localhost:${port}`);
});