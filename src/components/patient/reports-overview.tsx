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

type ReportsOverviewProps = {
  reports: (MedicalReport & { doctorName: string })[];
};

export default function ReportsOverview({ reports }: ReportsOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Medical Reports</CardTitle>
        <CardDescription>A list of all medical reports from your consultations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Summary</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {reports.length > 0 ? reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell>{format(new Date(report.date), 'MMMM dd, yyyy')}</TableCell>
                <TableCell className="font-medium">{report.title}</TableCell>
                <TableCell>{report.doctorName}</TableCell>
                <TableCell className="max-w-md truncate text-muted-foreground">{report.summary}</TableCell>
              </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No medical reports found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
