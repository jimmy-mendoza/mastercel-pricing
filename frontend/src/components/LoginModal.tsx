import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useAuth } from "@/context/auth-context";

type Props = {
  abierto: boolean;
  onCambiarAbierto: (abierto: boolean) => void;
};

type RespuestaLogin = {
  token: string;
  username: string;
  rol: string;
};

export default function LoginModal({ abierto, onCambiarAbierto }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mantener, setMantener] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [verPassword, setVerPassword] = useState(false);
  const { iniciarSesion, cerrarSesion, destinoLogin } = useAuth();
  const navigate = useNavigate();

  async function manejarEnvio(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setCargando(true);
    // Importante: quitamos cualquier token viejo antes de pedir uno nuevo
    cerrarSesion();

    try {
      const { data } = await api.post<RespuestaLogin>("/api/auth/login", {
        username,
        password,
      });
      iniciarSesion(
        { token: data.token, username: data.username, rol: data.rol },
        mantener,
      );
      setPassword("");
      setVerPassword(false);
      // Guardamos el destino ANTES de cerrar, porque al cerrar se borra
      const destino = destinoLogin;
      onCambiarAbierto(false);
      if (destino) navigate(destino);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError("Usuario o contraseña incorrectos");
      } else {
        setError("No se pudo conectar con el servidor");
      }
    } finally {
      setCargando(false);
    }
  }

  return (
    <Dialog open={abierto} onOpenChange={onCambiarAbierto}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-primary">
            Bienvenido
          </DialogTitle>
          <DialogDescription className="text-center">
            Ingresa con tu usuario y contraseña
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={manejarEnvio} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="username">Usuario</Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="h-11 rounded-full px-4"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                type={verPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="h-11 rounded-full px-4 pr-12"
              />
              <button
                type="button"
                onClick={() => setVerPassword(!verPassword)}
                aria-label={
                  verPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="absolute inset-y-0 right-4 flex items-center text-muted-foreground hover:text-foreground"
              >
                {verPassword ? (
                  <EyeOff className="size-5" />
                ) : (
                  <Eye className="size-5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="mantener"
              checked={mantener}
              onCheckedChange={(valor) => setMantener(valor === true)}
            />
            <Label htmlFor="mantener">Mantener sesión iniciada</Label>
          </div>

          {error && (
            <p className="text-center text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={cargando}
            className="h-11 w-full rounded-full text-base"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
