import { api } from "@/lib/api";

export type Proveedor = {
  id: number;
  nombre: string;
  ubicacion: string;
};

export type ProveedorForm = {
  nombre: string;
  ubicacion: string;
};

export async function listarProveedores() {
  const { data } = await api.get<Proveedor[]>("/api/proveedores");
  return data;
}

export async function crearProveedor(datos: ProveedorForm) {
  const { data } = await api.post<Proveedor>("/api/proveedores", datos);
  return data;
}

export async function actualizarProveedor(id: number, datos: ProveedorForm) {
  const { data } = await api.put<Proveedor>(`/api/proveedores/${id}`, datos);
  return data;
}

export async function eliminarProveedor(id: number) {
  await api.delete(`/api/proveedores/${id}`);
}
