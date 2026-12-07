const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true, maxlength: 120 },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 254,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    unique: true,
  },
  senhaHash: {
    type: String,
    required: true,
    match: /^\$2[ab]\$\d{2}\$[./A-Za-z0-9]{53}$/,
    select: false,
  },
});

module.exports = mongoose.model("Usuario", usuarioSchema);
