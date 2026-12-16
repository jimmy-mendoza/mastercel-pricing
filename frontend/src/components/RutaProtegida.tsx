import { useEffect, useRef } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "@/context/auth-context";

export default function RutaProtegida() {
  const { sesion, abrirLogin } = useAuth();
  const location = useLocation();
  // Si al llegar ya había sesión y luego desaparece, fue un "cerrar sesión":
  // en ese caso no queremos abrir el login, solo volver al inicio.
  const teniaSesion = useRef(sesion !== null);

  useEffect(() => {
    if (sesion) {
      teniaSesion.current = true;
      return;
    }
    if (!teniaSesion.current) {
      abrirLogin(location.pathname);
    }
  }, [sesion, abrirLogin, location.pathname]);

  if (!sesion) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
