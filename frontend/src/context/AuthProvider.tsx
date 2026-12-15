import { useState, type ReactNode } from "react";
import { AuthContext } from "@/context/auth-context";
import {
  guardarSesion,
  limpiarSesion,
  obtenerSesion,
  type Sesion,
} from "@/lib/auth";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null>(() => obtenerSesion());

  function iniciarSesion(nueva: Sesion, mantener: boolean) {
    guardarSesion(nueva, mantener);
    setSesion(nueva);
  }

  function cerrarSesion() {
    limpiarSesion();
    setSesion(null);
  }

  return (
    <AuthContext value={{ sesion, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext>
  );
}
