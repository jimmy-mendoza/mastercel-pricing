import { createContext, useContext } from "react";
import type { Sesion } from "@/lib/auth";

export type AuthContextValue = {
  sesion: Sesion | null;
  iniciarSesion: (sesion: Sesion, mantener: boolean) => void;
  cerrarSesion: () => void;
  loginAbierto: boolean;
  destinoLogin: string | null;
  abrirLogin: (destino?: string) => void;
  cerrarLogin: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return contexto;
}
