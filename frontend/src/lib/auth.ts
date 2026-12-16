const CLAVE = "mastercel_sesion"

export type Sesion = {
  token: string
  username: string
  rol: string
}

export function guardarSesion(sesion: Sesion, mantener: boolean) {
  limpiarSesion()
  // Con "mantener sesión": localStorage (sobrevive al cerrar el navegador).
  // Sin marcar: sessionStorage (se borra al cerrar la pestaña).
  const almacen = mantener ? localStorage : sessionStorage
  almacen.setItem(CLAVE, JSON.stringify(sesion))
}

export function obtenerSesion(): Sesion | null {
  const texto = localStorage.getItem(CLAVE) ?? sessionStorage.getItem(CLAVE)
  if (!texto) return null
  try {
    return JSON.parse(texto) as Sesion
  } catch {
    return null
  }
}

export function limpiarSesion() {
  localStorage.removeItem(CLAVE)
  sessionStorage.removeItem(CLAVE)
}