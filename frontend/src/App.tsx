import { NavLink, Outlet } from 'react-router'

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/pantallas', label: 'Pantallas' },
  { to: '/repuestos', label: 'Repuestos' },
  { to: '/proveedores', label: 'Proveedores' },
  { to: '/historial', label: 'Historial' },
  { to: '/estadisticas', label: 'Estadísticas' },
]

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex gap-4 bg-white p-4 shadow">
        {enlaces.map((enlace) => (
          <NavLink
            key={enlace.to}
            to={enlace.to}
            end={enlace.to === '/'}
            className={({ isActive }) =>
              isActive ? 'font-bold text-blue-600' : 'text-slate-600'
            }
          >
            {enlace.label}
          </NavLink>
        ))}
      </nav>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default App