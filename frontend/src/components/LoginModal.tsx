import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

type Props = {
  abierto: boolean
  onCambiarAbierto: (abierto: boolean) => void
}

export default function LoginModal({ abierto, onCambiarAbierto }: Props) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [mantener, setMantener] = useState(false)

  function manejarEnvio(e: React.FormEvent) {
    e.preventDefault()
    // Por ahora solo probamos el formulario (la contraseña nunca se imprime)
    console.log({ username, mantener })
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
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="h-11 rounded-full px-4"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="mantener"
              checked={mantener}
              onCheckedChange={(valor) => setMantener(valor === true)}
            />
            <Label htmlFor="mantener">Mantener sesión iniciada</Label>
          </div>

          <Button type="submit" className="h-11 w-full rounded-full text-base">
            Ingresar
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}