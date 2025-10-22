import mongoose from "mongoose";

const notaSchema = new mongoose.Schema({
  titulo: String,
  contenido: String,
  fecha: { type: Date, default: Date.now },
  usuarioId: String
});

export default mongoose.model("Nota", notaSchema);
