import axios from "axios"
import { obtenerSesion } from "@/lib/auth"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080",
})

// Antes de cada petición, agrega el token si hay sesión
api.interceptors.request.use((config) => {
  const sesion = obtenerSesion()
  if (sesion) {
    config.headers.Authorization = `Bearer ${sesion.token}`
  }
  return config
})