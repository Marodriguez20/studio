import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Appointment } from "@/lib/definitions";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { es } from 'date-fns/locale';

type AppointmentsOverviewProps = {
  appointments: (Appointment & { doctorName: string })[];
};

export default function AppointmentsOverview({ appointments }: AppointmentsOverviewProps) {
  const upcomingAppointments = appointments.filter(a => a.status === 'scheduled').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastAppointments = appointments.filter(a => a.status !== 'scheduled').sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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
              <TableHead>Médico</TableHead>
              <TableHead>Motivo</TableHead>
              <TableHead className="text-right">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apts.length > 0 ? apts.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell>{format(new Date(apt.date), 'MMMM dd, yyyy', { locale: es })}</TableCell>
                <TableCell>{apt.time}</TableCell>
                <TableCell>{apt.doctorName}</TableCell>
                <TableCell className="max-w-xs truncate">{apt.reason}</TableCell>
                <TableCell className="text-right">
                    <Badge variant={apt.status === 'completed' ? 'secondary' : apt.status === 'canceled' ? 'destructive' : 'default'} className="capitalize">
                      {apt.status === 'scheduled' && 'Programada'}
                      {apt.status === 'completed' && 'Completada'}
                      {apt.status === 'canceled' && 'Cancelada'}
                    </Badge>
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
        {renderTable(upcomingAppointments, "Próximas Citas", "Aquí están sus citas programadas.")}
        {renderTable(pastAppointments, "Citas Anteriores", "Un registro de sus citas previas.")}
    </div>
  );
}
