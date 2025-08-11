import dbConnect from "@/lib/mongodb";
import Empresa from "@/models/Empresa";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await dbConnect();
  const { nombreEmpresa, nit, direccion, correo, contraseña, tipoEmpresa, telefono } = await req.json();

  if (!nombreEmpresa || !nit || !direccion || !correo || !contraseña || !tipoEmpresa || !telefono) {
    return new Response(JSON.stringify({ error: "Todos los campos son obligatorios" }), { status: 400 });
  }

  const existe = await Empresa.findOne({ correo });
  if (existe) {
    return new Response(JSON.stringify({ error: "Correo ya registrado" }), { status: 400 });
  }

  const hash = await bcrypt.hash(contraseña, 10);
  const nuevaEmpresa = new Empresa({ nombreEmpresa, nit, direccion, correo, contraseña: hash, tipoEmpresa, telefono });
  await nuevaEmpresa.save();

  return new Response(JSON.stringify({ mensaje: "Registro exitoso" }), { status: 201 });
}
