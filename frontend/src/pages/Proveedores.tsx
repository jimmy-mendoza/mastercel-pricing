import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mensajeDeError } from "@/lib/errores";
import {
  crearProveedor,
  eliminarProveedor,
  listarProveedores,
  type Proveedor,
} from "@/services/proveedoresService";

export default function Proveedores() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [nombre, setNombre] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [proveedorAEliminar, setProveedorAEliminar] =
    useState<Proveedor | null>(null);
  const [eliminando, setEliminando] = useState(false);

  // Cargar la lista una sola vez, al abrir la página
  useEffect(() => {
    let activo = true;
    listarProveedores()
      .then((datos) => {
        if (activo) setProveedores(datos);
      })
      .catch((err) => {
        if (activo) setError(mensajeDeError(err));
      });
    return () => {
      activo = false;
    };
  }, []);

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setAviso("");

    if (!nombre.trim() || !ubicacion.trim()) {
      setError("Completa el nombre y la ubicación");
      return;
    }

    setGuardando(true);
    try {
      const nuevo = await crearProveedor({
        nombre: nombre.trim(),
        ubicacion: ubicacion.trim(),
      });
      setProveedores((anteriores) => [...anteriores, nuevo]);
      setNombre("");
      setUbicacion("");
      setAviso("Proveedor guardado");
    } catch (err) {
      setError(mensajeDeError(err));
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar() {
    if (!proveedorAEliminar) return;
    const { id } = proveedorAEliminar;

    setError("");
    setAviso("");
    setEliminando(true);
    try {
      await eliminarProveedor(id);
      setProveedores((anteriores) => anteriores.filter((p) => p.id !== id));
      setAviso("Proveedor eliminado");
    } catch (err) {
      setError(mensajeDeError(err));
    } finally {
      setEliminando(false);
      setProveedorAEliminar(null);
    }
  }

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-8 py-8">
      <div className="rounded-3xl bg-white p-6 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold tracking-wide text-primary">
          AGREGAR PROVEEDOR
        </h1>

        <form onSubmit={guardar} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="nombre">Nombre</Label>
            <Input
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="h-11 rounded-full px-4"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="ubicacion">Ubicación</Label>
            <Input
              id="ubicacion"
              value={ubicacion}
              onChange={(e) => setUbicacion(e.target.value)}
              className="h-11 rounded-full px-4"
            />
          </div>

          {error && (
            <p className="text-center text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          {aviso && (
            <p className="text-center text-sm font-medium text-success">
              {aviso}
            </p>
          )}

          <Button
            type="submit"
            disabled={guardando}
            className="h-11 w-full rounded-full text-base"
          >
            {guardando ? "Guardando..." : "Guardar"}
          </Button>
        </form>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-primary">
          Proveedores registrados
        </h2>

        {proveedores.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Todavía no hay proveedores.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {proveedores.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between rounded-2xl bg-white px-5 py-3 shadow-sm"
              >
                <div className="flex flex-col">
                  <span className="font-semibold">{p.nombre}</span>
                  <span className="text-sm text-muted-foreground">
                    {p.ubicacion}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setProveedorAEliminar(p)}
                  aria-label={`Eliminar ${p.nombre}`}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Dialog
        open={proveedorAEliminar !== null}
        onOpenChange={(abierto) => {
          if (!abierto) setProveedorAEliminar(null);
        }}
      >
        <DialogContent className="max-w-sm rounded-3xl">
          <DialogHeader>
            <DialogTitle>Eliminar proveedor</DialogTitle>
            <DialogDescription>
              ¿Seguro que quieres eliminar a {proveedorAEliminar?.nombre}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setProveedorAEliminar(null)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={eliminar}
              disabled={eliminando}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {eliminando ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
