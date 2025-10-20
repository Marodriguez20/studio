import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MedicalReport } from "@/lib/definitions";
import { format } from "date-fns";
import { es } from "date-fns/locale";

type ReportsOverviewProps = {
  reports: (MedicalReport & { doctorName: string })[];
};

export default function ReportsOverview({ reports }: ReportsOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sus Informes Médicos</CardTitle>
        <CardDescription>Una lista de todos los informes médicos de sus consultas.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Médico</TableHead>
              <TableHead>Resumen</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {reports.length > 0 ? reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell>{format(new Date(report.date), 'MMMM dd, yyyy', { locale: es })}</TableCell>
                <TableCell className="font-medium">{report.title}</TableCell>
                <TableCell>{report.doctorName}</TableCell>
                <TableCell className="max-w-md truncate text-muted-foreground">{report.summary}</TableCell>
              </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No se encontraron informes médicos.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
