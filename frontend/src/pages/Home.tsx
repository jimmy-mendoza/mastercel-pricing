import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Button>Principal</Button>
        <Button variant="destructive">Eliminar</Button>
        <Button variant="secondary">Secundario</Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="h-16 w-32 rounded-lg bg-primary" />
        <div className="h-16 w-32 rounded-lg bg-brand" />
        <div className="h-16 w-32 rounded-lg bg-success" />
        <div className="h-16 w-32 rounded-lg bg-warning" />
        <div className="h-16 w-32 rounded-lg bg-destructive" />
      </div>
    </div>
  )
}
