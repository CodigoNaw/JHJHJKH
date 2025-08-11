import { jwtDecode } from "jwt-decode";

/**
 * Obtiene todos los datos del usuario desde el token almacenado en localStorage
 * @returns {Object|null} Objeto con los datos del usuario o null si no hay token válido
 */
export function getUserData() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const decoded = jwtDecode(token);
    return decoded; // Aquí vienen todos los datos del login
  } catch (error) {
    console.error("Token inválido o no encontrado", error);
    return null;
  }
}
