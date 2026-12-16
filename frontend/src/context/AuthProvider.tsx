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
  const [loginAbierto, setLoginAbierto] = useState(false);
  const [destinoLogin, setDestinoLogin] = useState<string | null>(null);

  function iniciarSesion(nueva: Sesion, mantener: boolean) {
    guardarSesion(nueva, mantener);
    setSesion(nueva);
  }

  function cerrarSesion() {
    limpiarSesion();
    setSesion(null);
  }

  // destino = la ruta a la que queremos ir después de iniciar sesión
  function abrirLogin(destino?: string) {
    setDestinoLogin(destino ?? null);
    setLoginAbierto(true);
  }

  function cerrarLogin() {
    setLoginAbierto(false);
    setDestinoLogin(null);
  }

  return (
    <AuthContext
      value={{
        sesion,
        iniciarSesion,
        cerrarSesion,
        loginAbierto,
        destinoLogin,
        abrirLogin,
        cerrarLogin,
      }}
    >
      {children}
    </AuthContext>
  );
}
