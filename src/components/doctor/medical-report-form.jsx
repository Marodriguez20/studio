'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { useToast } from "@/hooks/use-toast";

export default function MedicalReportForm({ doctor, patients }) {
    const { toast } = useToast();

    const handleSubmit = (event) => {
        event.preventDefault();
        // En una aplicación real, esto sería una acción de servidor.
        // Aquí puedes usar axios para enviar los datos del formulario a tu API.
        // Ejemplo:
        // const formData = new FormData(event.currentTarget);
        // const data = Object.fromEntries(formData.entries());
        // axios.post('/api/medical-reports', data)
        //   .then(response => {
        //     toast({
        //       title: "Informe Enviado",
        //       description: "El informe médico ha sido guardado.",
        //     });
        //     event.target.reset();
        //   })
        //   .catch(error => {
        //     toast({
        //       variant: "destructive",
        //       title: "Error",
        //       description: "No se pudo guardar el informe médico.",
        //     });
        //   });
        console.log("Submitting medical report...");
        toast({
            title: "Informe Enviado",
            description: "El informe médico ha sido guardado (simulación).",
        });
        event.currentTarget.reset();
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crear Nuevo Informe Médico</CardTitle>
        <CardDescription>Complete los detalles a continuación para generar un nuevo informe.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Paciente</Label>
              <Select name="patientId" required>
                <SelectTrigger id="patient">
                  <SelectValue placeholder="Seleccione un paciente" />
                </SelectTrigger>
                <SelectContent>
                    {patients.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="date">Fecha</Label>
                <Input id="date" name="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Título del Informe</Label>
            <Input id="title" name="title" placeholder="p. ej., Resumen del Chequeo Anual" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="summary">Resumen</Label>
            <Textarea id="summary" name="summary" placeholder="Ingrese el resumen del paciente, diagnóstico y plan de tratamiento..." className="min-h-[200px]" required />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="submit">Guardar Informe</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
