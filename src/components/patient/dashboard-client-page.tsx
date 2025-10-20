'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Calendar, FileText } from 'lucide-react';
import type { Patient, Appointment, MedicalReport } from '@/lib/definitions';
import AppointmentsOverview from "./appointments-overview";
import ReportsOverview from "./reports-overview";
import Profile from "./profile";

type PatientDashboardClientPageProps = {
    patient: Patient;
    appointments: (Appointment & { doctorName: string; })[];
    reports: (MedicalReport & { doctorName: string; })[];
};

export default function PatientDashboardClientPage({ patient, appointments, reports }: PatientDashboardClientPageProps) {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Bienvenido, {patient.name}</h1>
        <p className="text-muted-foreground">Aquí está su panel de salud personal.</p>
      </div>
      
      <Tabs defaultValue="appointments" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="appointments"><Calendar className="mr-2 h-4 w-4" />Citas</TabsTrigger>
          <TabsTrigger value="reports"><FileText className="mr-2 h-4 w-4" />Informes Médicos</TabsTrigger>
          <TabsTrigger value="profile"><User className="mr-2 h-4 w-4" />Perfil</TabsTrigger>
        </TabsList>
        <TabsContent value="appointments">
            <AppointmentsOverview appointments={appointments} />
        </TabsContent>
        <TabsContent value="reports">
            <ReportsOverview reports={reports} />
        </TabsContent>
        <TabsContent value="profile">
            <Profile patient={patient} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
