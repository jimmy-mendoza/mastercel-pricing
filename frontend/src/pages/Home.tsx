import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <Button variant="success">Guardar consulta</Button>
      <Button variant="warning">Actualizar precio</Button>
    </div>
  )
}
