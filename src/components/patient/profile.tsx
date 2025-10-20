import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Patient } from "@/lib/definitions";

export default function Profile({ patient }: { patient: Patient }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Información Personal</CardTitle>
        <CardDescription>Vea y gestione sus datos personales.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input id="name" defaultValue={patient.name} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input id="email" type="email" defaultValue={patient.email} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="dob">Fecha de Nacimiento</Label>
                <Input id="dob" defaultValue={patient.dateOfBirth} readOnly />
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Número de Teléfono</Label>
                <Input id="phone" defaultValue={patient.phone} readOnly />
            </div>
        </div>
        <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input id="address" defaultValue={patient.address} readOnly />
        </div>
        <div className="flex justify-end pt-4">
            <Button disabled>Editar Perfil</Button>
        </div>
      </CardContent>
    </Card>
  );
}
