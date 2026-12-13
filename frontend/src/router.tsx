import { createBrowserRouter } from 'react-router'
import App from '@/App'
import Estadisticas from './pages/Estadisticas'
import Historial from './pages/Historial'
import Home from './pages/Home'
import Login from './pages/Login'
import Pantallas from './pages/Pantallas'
import Proveedores from './pages/Proveedores'
import Repuestos from './pages/Repuestos'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: 'pantallas', Component: Pantallas },
      { path: 'repuestos', Component: Repuestos },
      { path: 'proveedores', Component: Proveedores },
      { path: 'historial', Component: Historial },
      { path: 'estadisticas', Component: Estadisticas },
      { path: 'login', Component: Login },
    ],
  },
])
