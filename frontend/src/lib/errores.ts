import axios from "axios";

export function mensajeDeError(
  err: unknown,
  porDefecto = "Ocurrió un error inesperado",
): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return "No se pudo conectar con el servidor";
        return err.response.data?.message ?? porDefecto;
  }
  return porDefecto;
}
