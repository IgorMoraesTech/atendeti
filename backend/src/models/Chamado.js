const mongoose = require("mongoose");

const chamadoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },
    descricao: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    },
    categoria: {
      type: String,
      required: true,
      enum: ["hardware", "software", "rede", "outros"]
    },
    prioridade: {
      type: String,
      required: true,
      enum: ["baixa", "media", "alta"],
      default: "media"
    },
    status: {
      type: String,
      required: true,
      enum: ["aberto", "em andamento", "resolvido"],
      default: "aberto"
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chamado", chamadoSchema);
