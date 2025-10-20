import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/lib/definitions";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { es } from 'date-fns/locale';

type AppointmentsManagementProps = {
  appointments: (Appointment & { patientName: string })[];
};

export default function AppointmentsManagement({ appointments }: AppointmentsManagementProps) {
  const scheduledAppointments = appointments.filter(a => a.status === 'scheduled').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const completedAppointments = appointments.filter(a => a.status === 'completed').sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const renderTable = (apts: typeof appointments, title: string, description: string) => (
     <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Paciente</TableHead>
              <TableHead>Motivo</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apts.length > 0 ? apts.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell>{format(new Date(apt.date), 'MMMM dd, yyyy', { locale: es })}</TableCell>
                <TableCell>{apt.time}</TableCell>
                <TableCell>{apt.patientName}</TableCell>
                <TableCell className="max-w-xs truncate">{apt.reason}</TableCell>
                <TableCell className="text-right">
                    {apt.status === 'scheduled' ? (
                        <div className="space-x-2">
                            <Button variant="outline" size="sm" disabled>Reprogramar</Button>
                            <Button variant="destructive" size="sm" disabled>Cancelar</Button>
                        </div>
                    ) : (
                        <Badge variant="secondary">Completada</Badge>
                    )}
                </TableCell>
              </TableRow>
            )) : (
                 <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No se encontraron citas.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
        {renderTable(scheduledAppointments, "Citas Programadas", "Gestione sus próximas citas.")}
        {renderTable(completedAppointments, "Citas Completadas", "Revise las citas pasadas.")}
    </div>
  );
}
