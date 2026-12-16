import { createBrowserRouter } from "react-router";
import App from "@/App";
import RutaProtegida from "@/components/RutaProtegida";
import Estadisticas from "./pages/Estadisticas";
import Historial from "./pages/Historial";
import Home from "./pages/Home";
import Pantallas from "./pages/Pantallas";
import Proveedores from "./pages/Proveedores";
import Repuestos from "./pages/Repuestos";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      {
        // Todo lo que está aquí dentro requiere sesión
        Component: RutaProtegida,
        children: [
          { path: "pantallas", Component: Pantallas },
          { path: "repuestos", Component: Repuestos },
          { path: "proveedores", Component: Proveedores },
          { path: "historial", Component: Historial },
          { path: "estadisticas", Component: Estadisticas },
        ],
      },
    ],
  },
]);
