import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { LogOut, Menu, UserRound, X } from "lucide-react";
import logo from "@/assets/mastercel-logo-recortado.png";
import { Button } from "@/components/ui/button";
import LoginModal from "@/components/LoginModal";
import { useAuth } from "@/context/auth-context";

const enlaces = [
  { to: "/pantallas", texto: "Pantallas" },
  { to: "/repuestos", texto: "Repuestos" },
  { to: "/proveedores", texto: "Proveedores" },
  { to: "/historial", texto: "Historial" },
  { to: "/estadisticas", texto: "Estadísticas" },
];

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { sesion, cerrarSesion, loginAbierto, abrirLogin, cerrarLogin } =
    useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-brand">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          {/* Hamburguesa: solo en celular */}
          <button
            className="text-white md:hidden"
            onClick={() => setMenuAbierto(true)}
            aria-label="Abrir menú"
          >
            <Menu className="size-7" />
          </button>

          <NavLink to="/">
            <img src={logo} alt="MasterCel GT" className="h-9 w-auto" />
          </NavLink>

          {/* Pestañas: solo en escritorio */}
          <ul className="hidden items-center gap-1 md:flex">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <NavLink
                  to={enlace.to}
                  className={({ isActive }) =>
                    "rounded-lg px-4 py-2 text-sm font-medium transition-colors " +
                    (isActive
                      ? "bg-accent text-primary"
                      : "text-white hover:bg-white/15")
                  }
                >
                  {enlace.texto}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Sesión: escritorio */}
          {sesion ? (
            <div className="hidden items-center gap-3 md:flex">
              <span className="text-sm font-medium text-white">
                {sesion.username}
              </span>
              <Button
                size="lg"
                onClick={cerrarSesion}
                className="bg-black text-white hover:bg-black/80"
              >
                Cerrar sesión
              </Button>
            </div>
          ) : (
            <Button
              size="lg"
              onClick={() => abrirLogin()}
              className="hidden bg-black text-white hover:bg-black/80 md:inline-flex"
            >
              Iniciar sesión
            </Button>
          )}

          {/* Sesión: celular */}
          <button
            className="text-white md:hidden"
            onClick={() => (sesion ? cerrarSesion() : abrirLogin())}
            aria-label={sesion ? "Cerrar sesión" : "Iniciar sesión"}
          >
            {sesion ? (
              <LogOut className="size-7" />
            ) : (
              <UserRound className="size-7" />
            )}
          </button>
        </nav>
      </header>

      {/* Menú que cubre la pantalla (celular) */}
      {menuAbierto && (
        <div className="fixed inset-0 z-50 flex flex-col bg-brand md:hidden">
          <div className="flex h-16 items-center px-4">
            <button
              className="text-white"
              onClick={() => setMenuAbierto(false)}
              aria-label="Cerrar menú"
            >
              <X className="size-7" />
            </button>
          </div>
          <ul className="flex flex-col gap-3 px-6 pt-4">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <NavLink
                  to={enlace.to}
                  onClick={() => setMenuAbierto(false)}
                  className={({ isActive }) =>
                    "block rounded-xl px-5 py-4 text-xl font-medium " +
                    (isActive
                      ? "bg-accent text-primary"
                      : "bg-primary text-white")
                  }
                >
                  {enlace.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
      <LoginModal
        abierto={loginAbierto}
        onCambiarAbierto={(abierto) => (abierto ? abrirLogin() : cerrarLogin())}
      />
    </div>
  );
}
