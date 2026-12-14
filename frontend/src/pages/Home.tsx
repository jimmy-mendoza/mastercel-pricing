import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>MasterCel Pricing</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Prueba</Button>
      </CardContent>
    </Card>
  )
}