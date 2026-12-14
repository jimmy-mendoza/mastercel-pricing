import { Link } from "react-router"
import { BarChart3, History, Smartphone, Truck, Wrench } from "lucide-react"

const opciones = [
  { to: "/pantallas", texto: "Pantallas", icono: Smartphone },
  { to: "/repuestos", texto: "Repuestos", icono: Wrench },
  { to: "/proveedores", texto: "Proveedores", icono: Truck },
  { to: "/historial", texto: "Historial", icono: History },
  { to: "/estadisticas", texto: "Estadísticas", icono: BarChart3 },
]

export default function Home() {
  return (
    <section className="py-8">
      <h1 className="mb-8 text-center text-2xl font-bold tracking-wide text-primary md:text-3xl">
        CONSULTOR DE PRECIOS
      </h1>

            <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-4 md:gap-6">
        {opciones.map(({ to, texto, icono: Icono }) => (
          <Link
            key={to}
            to={to}
            className="flex aspect-square w-[calc(50%-0.5rem)] flex-col items-center justify-center gap-3 rounded-2xl bg-primary text-primary-foreground shadow-md transition-transform hover:scale-105 md:w-[calc(33.333%-1rem)]"
          >
            <Icono className="size-10 md:size-12" />
            <span className="text-lg font-semibold">{texto}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}