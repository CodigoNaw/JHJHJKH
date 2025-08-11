"use client";
import { useEffect, useState } from "react";
import { getUserData } from "@/utils/getUserData";
import { useRouter } from "next/navigation";

export default function UsuarioDashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const data = getUserData();
    if (!data) {
      router.push("/usuario-login");
      return;
    }
    if (data.rol !== "usuario") {
      if (data.rol === "empresa") router.push("/empresa-dashboard");
      if (data.rol === "admin") router.push("/admin-dashboard");
      return;
    }
    setUser(data);
  }, [router]);

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-3xl font-bold">Hola {user.nombre}</h1>
      <p>Rol: {user.rol}</p>
      <p>Correo: {user.correo}</p>
      <p>Documento: {user.tipoDocumento} {user.numeroDocumento}</p>
      <p>Teléfono: {user.telefono}</p>
    </div>
  );
}
