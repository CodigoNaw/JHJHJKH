import mongoose from "mongoose";

const EmpresaSchema = new mongoose.Schema({
  nombreEmpresa: String,
  nit: String,
  direccion: String,
  correo: { type: String, unique: true },
  contraseña: String,
  tipoEmpresa: String,
  telefono: String,
  rol: { type: String, default: "empresa" },
}, { timestamps: true });

export default mongoose.models.Empresa || mongoose.model("Empresa", EmpresaSchema);
